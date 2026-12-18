/**
 * KANJI-ADAPTIVE-SRS — real PostgreSQL integration (owner mission 2026-12-19,
 * §۸ item ۱۹: API/PostgreSQL/content consistency).
 *
 * Runs only in the integration suite (the portable PG18 / the CI service
 * container). It pins the persistence contract the InMemory twin cannot
 * prove:
 *  - the 0018 migration's three tables exist and serve the Pg store;
 *  - ONE row per (user, kanji) carries ONE word-level `card` (the single
 *    FSRS schedule) — three facets, never three schedules;
 *  - a graded facet advances the KANJI card, records the facet history and
 *    the revlog row (with the writing/reading observation columns);
 *  - the queue's due count is PRIMARY kanji while the queue carries the
 *    rotation turns;
 *  - the content registry (the real 人 station) + the eligibility gate
 *    serve the same kanji id the API would;
 *  - the legacy kj-rec/kj-wri pair migrates into the ONE card and retires
 *    both rows (idempotent).
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { and, eq } from 'drizzle-orm';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { fsrsCards, kanjiSrsCards, kanjiSrsRevlogs, kanjiSrsSessions, lessons, stationProgress } from '../../db/schema';
import { PgKanjiSrsStore } from '@/modules/kanji-srs/store';
import { KANJI_SRS_FACETS } from '@/modules/kanji-srs/scheduler';
import { kanjiTeachingData } from '@/modules/kanji-srs/content-map';
import { KANJI_STATION_SOURCE as CONTENT_SOURCE } from '@/modules/kanji-srs/eligibility';

beforeAll(async () => {
  await ensureTestDatabase();
});

/** Complete a station for the user (the eligibility gate's own table). */
async function completeStation(userId: string, stationSlug: string): Promise<void> {
  const { db } = getDbClient();
  const [lesson] = await db.select().from(lessons).where(eq(lessons.slug, stationSlug)).limit(1);
  expect(lesson).toBeDefined();
  await db
    .insert(stationProgress)
    .values({
      userId,
      stationId: lesson!.id,
      status: 'completed',
      attemptCount: 1,
      completedAt: new Date(),
      lastActivityAt: new Date(),
    })
    .onConflictDoNothing();
}

describe('Pg kanji word-level SRS (real PostgreSQL, migration 0018)', () => {
  it('the 0018 tables exist and the content/eligibility maps agree on the shipped kanji', async () => {
    const { db } = getDbClient();
    // the three tables are live (the migrate-seed spec already applied 0000..0018)
    await db.select().from(kanjiSrsCards).limit(1);
    await db.select().from(kanjiSrsRevlogs).limit(1);
    await db.select().from(kanjiSrsSessions).limit(1);
    // the CONTENT truth: 人's teaching data joins the real chapter content
    const hito = kanjiTeachingData('kj-4eba')!;
    expect(hito.ref.literal).toBe('人');
    expect(hito.stations).toContain('stn-fm01-23-kanji');
    expect(CONTENT_SOURCE.get('kj-4eba')!.stations).toContain('stn-fm01-23-kanji');
    // the facet set is exactly the three assessment modes
    expect(KANJI_SRS_FACETS).toEqual(['meaning-recognition', 'vocabulary-reading', 'active-writing']);
  });

  it('one kanji = one card: the rotation turns serve from ONE row with ONE schedule', async () => {
    const userId = `it-kanji-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    await completeStation(userId, 'stn-fm01-23-kanji');
    const store = new PgKanjiSrsStore();
    const now = new Date();

    await store.enroll(userId, ['kj-4eba'], 'stn-fm01-23-kanji', now);
    const { entries, dueCount } = await store.listDueQueueWithCount(userId, now, 50);
    expect(entries).toHaveLength(3); // the first rotation round (one per facet)
    expect(dueCount).toBe(1); // ONE primary review item (the kanji itself)
    expect(entries.map((e) => e.facet)).toEqual([...KANJI_SRS_FACETS]);

    // grade the first turn: the WORD card advances + the facet history lands
    const out = await store.submit(
      userId,
      { kanjiId: 'kj-4eba', facet: 'meaning-recognition', rating: 'good', clientReviewId: crypto.randomUUID() },
      now,
    );
    expect(out.outcome).toBe('applied');
    const cards = await store.listCards(userId);
    expect(cards).toHaveLength(1);
    expect(cards[0]!.card.reps).toBe(1);
    expect(cards[0]!.facetStats['meaning-recognition']!.timesSeen).toBe(1);
    expect(cards[0]!.phase).toBe('coverage');

    // the writing facet carries the stroke attempt observation on the revlog
    const w = await store.submit(
      userId,
      {
        kanjiId: 'kj-4eba',
        facet: 'active-writing',
        rating: 'good',
        clientReviewId: crypto.randomUUID(),
        writingAttempt: [
          { character: '人', verdict: 'pass', strokesTotal: 2, strokesFirstTry: 2, totalMistakes: 0, durationMs: 6_000 },
        ],
        readingCheck: [{ wordId: 'voc-nihonjin', recalled: true }],
      },
      now,
    );
    expect(w.outcome).toBe('applied');
    const revlogs = await getDbClient()
      .db.select()
      .from(kanjiSrsRevlogs)
      .where(and(eq(kanjiSrsRevlogs.userId, userId), eq(kanjiSrsRevlogs.kanjiId, 'kj-4eba')));
    expect(revlogs).toHaveLength(2);
    const writingRow = revlogs.find((r) => r.facet === 'active-writing')!;
    expect(writingRow.writingAttempt).not.toBeNull();
    expect(writingRow.readingCheck).not.toBeNull();
    // still ONE row in the cards table — three facets, never three schedules
    const rows = await getDbClient().db.select().from(kanjiSrsCards).where(eq(kanjiSrsCards.userId, userId));
    expect(rows).toHaveLength(1);
  });

  it('the eligibility gate: an uncompleted kanji station serves NOTHING', async () => {
    const userId = `it-kanji-gate-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgKanjiSrsStore();
    const now = new Date();
    // enroll WITHOUT completing the station — the row exists but never serves
    await store.enroll(userId, ['kj-4eba'], 'stn-fm01-23-kanji', now);
    const { entries, dueCount } = await store.listDueQueueWithCount(userId, now, 50);
    expect(entries).toHaveLength(0);
    expect(dueCount).toBe(0);
    expect((await store.listCards(userId))).toHaveLength(0);
    // history is preserved (the row stays; it just stops serving)
    const raw = await getDbClient().db.select().from(kanjiSrsCards).where(eq(kanjiSrsCards.userId, userId));
    expect(raw).toHaveLength(1);
  });

  it('the legacy kj-rec/kj-wri pair migrates into the ONE card and both rows retire (idempotent)', async () => {
    const userId = `it-kanji-mig-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    const now = new Date();
    // seed a synthetic pre-migration pair: kj-wri more reviewed than kj-rec
    const cardJson = (reps: number, due: Date): import('ts-fsrs').Card => ({
      state: 2 as import('ts-fsrs').Card['state'],
      stability: 5 + reps,
      difficulty: 5,
      due,
      last_review: new Date(now.getTime() - 86_400_000),
      learning_steps: 0,
      scheduled_days: 3,
      reps,
      lapses: 0,
    });
    await db.insert(fsrsCards).values([
      {
        userId,
        itemId: 'kj-rec-kj-4eba',
        kind: 'kj-rec',
        wave: 1,
        enrolledStation: 'stn-fm01-23-kanji',
        card: cardJson(2, now),
        due: now,
        cardState: 2,
        enrolledAt: now,
        updatedAt: now,
      },
      {
        userId,
        itemId: 'kj-wri-kj-4eba',
        kind: 'kj-wri',
        wave: 2,
        enrolledStation: 'stn-fm01-23-kanji',
        card: cardJson(5, now),
        due: now,
        cardState: 2,
        enrolledAt: now,
        updatedAt: now,
      },
    ]);

    const store = new PgKanjiSrsStore();
    const first = await store.migrateLegacyKanjiCards(userId, now);
    expect(first.migrated).toEqual(['kj-4eba']);
    // the ONE card carries the MORE-REVIEWED schedule (kj-wri, reps 5)
    const [row] = await db.select().from(kanjiSrsCards).where(eq(kanjiSrsCards.userId, userId));
    expect(row!.card).not.toBeNull();
    expect((row!.card as { reps: number }).reps).toBe(5);
    expect(row!.kanjiMigratedAt).not.toBeNull();
    // facet history seeds from BOTH legacy cards (rec → meaning, wri → writing)
    const stats = row!.facetStats as Record<string, { timesSeen: number }>;
    expect(stats['meaning-recognition']!.timesSeen).toBe(2);
    expect(stats['active-writing']!.timesSeen).toBe(5);
    expect(stats['vocabulary-reading']).toBeUndefined(); // never invented
    // BOTH legacy rows retired — the old queue stops serving the kanji twice
    const legacyAfter = await db.select().from(fsrsCards).where(eq(fsrsCards.userId, userId));
    expect(legacyAfter.map((r) => r.kind).sort()).toEqual(['kj-rec-migrated', 'kj-wri-migrated']);
    // idempotent: the second run migrates nothing
    const second = await store.migrateLegacyKanjiCards(userId, now);
    expect(second.migrated).toHaveLength(0);
  });

  it('the pinned session survives refresh (reconcile) and skip re-queues the tail', async () => {
    const userId = `it-kanji-sess-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    await completeStation(userId, 'stn-fm01-23-kanji');
    const store = new PgKanjiSrsStore();
    const now = new Date();
    await store.enroll(userId, ['kj-4eba', 'kj-56fd'], 'stn-fm01-23-kanji', now);
    await completeStation(userId, 'stn-fm01-kanji-kuni');

    const build = () => store.listDueQueue(userId, now, 20);
    const session = await store.ensureSession(userId, build, now);
    expect(session.queue.length).toBe(6); // two fresh kanji × three facets
    // refresh (reconcile) keeps the same current card — nothing advances
    const reconciled = await store.reconcileSession(userId, build, now);
    expect(reconciled.position).toBe(0);
    expect(reconciled.queue[0]).toEqual(session.queue[0]);
    // skip (the route's exact store calls): advance + extend at the tail
    const first = session.queue[0]!;
    await store.advanceSession(userId, now);
    const after = await store.extendSession(userId, [{ kanjiId: first.kanjiId, facet: first.facet }]);
    expect(after!.queue.length).toBe(7);
    expect(after!.queue[after!.queue.length - 1]).toEqual(first); // same card, SAME facet
    expect(after!.position).toBe(1); // the pointer moved past it
  });
});
