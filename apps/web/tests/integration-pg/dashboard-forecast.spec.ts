/**
 * HANASO — HOME-DASHBOARD CP-3 integration (real PostgreSQL 18).
 *
 * The forecast's laws against the REAL tables the engines write:
 *  - the Pg stores' cards (kana/vocab single-card law) + legacy fsrs rows
 *    project onto the LEARNER-LOCAL day buckets;
 *  - a legacy `kn`/`w` row whose item a modern engine owns NEVER
 *    double-counts (the real cross-store dedupe over real rows);
 *  - overdue / due-later-today / future days stay separated;
 *  - READ-ONLY: the resolve writes NOTHING (no revlog row, no card row
 *    change) — the FSRS schedules are untouched by the analytics.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { createEmptyCard } from 'ts-fsrs';
import { and, eq } from 'drizzle-orm';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import {
  kanaSrsCards,
  vocabSrsCards,
  fsrsCards,
  kanaSrsRevlogs,
  vocabSrsRevlogs,
  lessons,
  stationProgress,
} from '../../db/schema';
import { resolveReviewForecast } from '@/modules/dashboard/forecast';
import { VOCAB_WORD_SOURCE } from '@/modules/vocab-srs/eligibility';

beforeAll(async () => {
  await ensureTestDatabase();
});

const TZ = 'Asia/Tehran';

/** A real ts-fsrs Card with the given due instant. */
function cardAt(due: Date) {
  return { ...createEmptyCard(due), due };
}

/** Complete a real teaching station for a seeded vocab word so the card is
 * ELIGIBLE (the R4 gate: taught-by-completed-station) — the honest path a
 * real learner walks; no backdoor. */
async function completeWordStation(userId: string, wordId: string): Promise<void> {
  const { db } = getDbClient();
  const source = VOCAB_WORD_SOURCE.get(wordId);
  expect(source, `word ${wordId} must be a real seeded word`).toBeTruthy();
  const slug = source!.stations[0]!;
  const [lesson] = await db.select({ id: lessons.id }).from(lessons).where(eq(lessons.slug, slug)).limit(1);
  expect(lesson, `lesson ${slug} must be seeded`).toBeTruthy();
  /* idempotent: two words often share their teaching station */
  await db
    .insert(stationProgress)
    .values({ userId, stationId: lesson!.id, status: 'completed', completedAt: new Date() })
    .onConflictDoUpdate({
      target: [stationProgress.userId, stationProgress.stationId],
      set: { status: 'completed', completedAt: new Date() },
    });
}

/** Two real seeded word ids (different words, whatever the curriculum ships). */
function realWordIds(): [string, string] {
  const ids = [...VOCAB_WORD_SOURCE.keys()];
  expect(ids.length).toBeGreaterThanOrEqual(2);
  return [ids[0]!, ids[1]!];
}

/** 2026-12-20 12:00 Tehran = 08:30Z (a fixed 'now' so the buckets are stable). */
const NOW = new Date('2026-12-20T08:30:00Z');
const DAY = 24 * 3600 * 1000;

describe('dashboard forecast (real PostgreSQL)', () => {
  it('projects the real cards onto learner-local days; dedupes cross-store; writes nothing', async () => {
    const userId = `it-forecast-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();

    /* ——— the real sources, raw inserts into the SAME tables the engines
     * write (single-card law: one row per item, one due) ——— */
    await db.insert(kanaSrsCards).values([
      /* overdue: due 2 local days ago */
      { userId, kanaId: 'hira-a', card: cardAt(new Date(NOW.getTime() - 2 * DAY)) },
      /* tomorrow midday */
      { userId, kanaId: 'hira-b', card: cardAt(new Date('2026-12-21T09:00:00Z')) },
      /* +3 days (inside the 3-day window) */
      { userId, kanaId: 'hira-c', card: cardAt(new Date('2026-12-23T09:00:00Z')) },
    ]);
    /* the real word ids (R4: only a taught-by-completed-station word is
     * eligible — we complete the real teaching stations, the honest path) */
    const [wordTonight, wordPlus4] = realWordIds();
    await completeWordStation(userId, wordTonight);
    await completeWordStation(userId, wordPlus4);
    await db.insert(vocabSrsCards).values([
      /* tonight 21:30 Tehran */
      { userId, wordId: wordTonight, card: cardAt(new Date('2026-12-20T18:00:00Z')) },
      /* +4 days */
      { userId, wordId: wordPlus4, card: cardAt(new Date('2026-12-24T09:00:00Z')) },
    ]);
    /* legacy rows: one orphan (chrk → counts, +7d), one vocab twin (w →
     * deduped against the modern wordPlus4), one kana twin (kn-rec-hira-a →
     * deduped against the modern hira-a) */
    await db.insert(fsrsCards).values([
      {
        userId,
        itemId: 'chrk-fm01-l02',
        kind: 'chrk',
        card: cardAt(new Date('2026-12-27T09:00:00Z')),
        due: new Date('2026-12-27T09:00:00Z'),
      },
      {
        userId,
        itemId: `w-fm01-${wordPlus4.replace(/^voc-/, '')}`,
        kind: 'w',
        card: cardAt(new Date('2026-12-25T09:00:00Z')),
        due: new Date('2026-12-25T09:00:00Z'),
      },
      {
        userId,
        itemId: 'kn-rec-hira-a',
        kind: 'kn',
        card: cardAt(new Date('2026-12-19T09:00:00Z')),
        due: new Date('2026-12-19T09:00:00Z'),
      },
    ]);

    /* the pre-read truth (for the read-only assertion) */
    const kanaBefore = await db.select().from(kanaSrsCards);
    const vocabBefore = await db.select().from(vocabSrsCards);

    const f = await resolveReviewForecast(userId, TZ, NOW);

    /* ——— the buckets ——— */
    expect(f.degraded).toBe(false);
    expect(f.timezone).toBe(TZ);
    expect(f.overdue).toBe(1); // hira-a, due 2 days ago (the kn twin is deduped)
    expect(f.dueNow).toBe(1);
    expect(f.dueLaterToday).toBe(1); // the tonight word (21:30 Tehran)
    expect(f.days).toHaveLength(7);
    expect(f.days[0]!.dateKey).toBe('2026-12-21');
    expect(f.days[0]!.count).toBe(1); // hira-b tomorrow
    expect(f.days[2]!.count).toBe(1); // hira-c (+3d → 2026-12-23)
    expect(f.days[3]!.count).toBe(1); // wordPlus4 (+4d → 2026-12-24)
    expect(f.days[6]!.count).toBe(1); // chrk +7d (2026-12-27)
    expect(f.tomorrowTotal).toBe(1);
    expect(f.next3Total).toBe(2); // hira-b (+1) + hira-c (+3)
    expect(f.next7Total).toBe(4); // hira-b, hira-c, wordPlus4, chrk
    /* unique live cards: 3 kana + 2 vocab + 1 orphan legacy = 6
     * (the w/kn twins never count) */
    expect(f.totalCards).toBe(6);

    /* ——— READ-ONLY: nothing was written ——— */
    const kanaAfter = await db.select().from(kanaSrsCards);
    const vocabAfter = await db.select().from(vocabSrsCards);
    expect(kanaAfter).toEqual(kanaBefore);
    expect(vocabAfter).toEqual(vocabBefore);
    const revlogs = await db.select().from(kanaSrsRevlogs).where(eq(kanaSrsRevlogs.userId, userId));
    expect(revlogs).toHaveLength(0);
    const vocabRevlogs = await db.select().from(vocabSrsRevlogs).where(eq(vocabSrsRevlogs.userId, userId));
    expect(vocabRevlogs).toHaveLength(0);
  });

  it('a second resolve after a REAL review reflects the new schedule instantly (live)', async () => {
    const userId = `it-forecast2-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    await db.insert(kanaSrsCards).values([
      { userId, kanaId: 'hira-a', card: cardAt(new Date(NOW.getTime() - DAY)) }, // overdue now
    ]);

    const before = await resolveReviewForecast(userId, TZ, NOW);
    expect(before.dueNow).toBe(1);
    expect(before.overdue).toBe(1);

    /* the learner reviews it (a real overdue card moving to +3d) */
    await db
      .update(kanaSrsCards)
      .set({ card: cardAt(new Date('2026-12-23T09:00:00Z')) })
      .where(eqUserAndKana(userId, 'hira-a'));

    const after = await resolveReviewForecast(userId, TZ, NOW);
    expect(after.dueNow).toBe(0);
    expect(after.overdue).toBe(0);
    expect(after.days[2]!.count).toBe(1); // now lives on +3 (2026-12-23)
  });

  it("the learner's timezone preference moves the day lines (same data)", async () => {
    const userId = `it-forecast3-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    /* 2026-12-21T01:00Z = Dec 21 04:30 Tehran = Dec 20 17:00 Los Angeles */
    await db
      .insert(kanaSrsCards)
      .values([{ userId, kanaId: 'hira-a', card: cardAt(new Date('2026-12-21T01:00:00Z')) }]);

    const tehran = await resolveReviewForecast(userId, 'Asia/Tehran', NOW);
    expect(tehran.dueLaterToday).toBe(0);
    expect(tehran.days[0]!.count).toBe(1); // tomorrow (Dec 21) in Tehran

    const la = await resolveReviewForecast(userId, 'America/Los_Angeles', NOW);
    expect(la.days[0]!.count).toBe(0); // not a future day in LA
    expect(la.dueLaterToday).toBe(1); // it is LA's later-today
  });
});

/* the local where-helper over the drizzle primitives above */
function eqUserAndKana(userId: string, kanaId: string) {
  return and(eq(kanaSrsCards.userId, userId), eq(kanaSrsCards.kanaId, kanaId));
}
