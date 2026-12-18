/**
 * KANJI-SRS — real PostgreSQL integration (KANJI-REVIEW mission 2026-12-18:
 * «سیستم آموزش و مرور تطبیقی کانجی» — one kanji, one card, one FSRS, three
 * facets). The owner's test ⑲ — API / PostgreSQL / content coherence.
 *
 * Runs only in the integration suite (CI's PostgreSQL 18 service). It pins:
 *  - one row per (learner, kanji) carries ONE word-level `card` and the
 *    per-facet bookkeeping in `mode_stats` jsonb — NO per-facet rows anywhere;
 *  - the three facets (meaning / reading / writing) all submit through the
 *    single schedule; the served facet's revlog row records before/after;
 *  - the coverage rows materialize WITHOUT touching the schedule;
 *  - submit is idempotent on clientReviewId; an unknown kanji is honest;
 *  - the legacy `kj-rec-*`/`kj-wri-*` pair carries onto the ONE card (the
 *    recognition history lands on the MEANING facet — the same direction)
 *    and both legacy rows retire on the real fsrs_cards table.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { and, eq, inArray } from 'drizzle-orm';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { fsrsCards, kanjiSrsCards, kanjiSrsRevlogs } from '../../db/schema';
import { PgKanjiSrsStore } from '@/modules/kanji-srs/store';
import { KANJI_SRS_MODES } from '@/modules/kanji-srs/scheduler';
import { validKanjiModesForId } from '@/modules/kanji-srs/resolve';

beforeAll(async () => {
  await ensureTestDatabase();
});

const HITO = 'kj-4eba'; // 人
const KUNI = 'kj-56fd'; // 国

describe('Pg kanji SRS (real PostgreSQL) — one kanji, one card, three facets', () => {
  it('one kanji = one card; the queue serves ONE entry per kanji with ONE facet', async () => {
    const userId = `it-kanji-srs-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgKanjiSrsStore();
    const now = new Date();
    await store.enroll(userId, [HITO, KUNI], 'stn-fm01-23-kanji', now);

    const { entries, dueCount } = await store.listDueQueueWithCount(userId, now, 50);
    expect(entries).toHaveLength(2); // ONE entry per PRIMARY kanji
    expect(dueCount).toBe(2);
    expect(new Set(entries.map((e) => e.kanjiId))).toEqual(new Set([HITO, KUNI]));
    // the coverage rotation's FIRST facet serves both fresh kanji
    expect(entries.every((e) => e.mode === 'meaning')).toBe(true);
    // the valid facet set is content-derived: the dossier serves all three
    expect(validKanjiModesForId(HITO)).toEqual(KANJI_SRS_MODES);
  });

  it('the THREE FACETS all advance the ONE schedule; the served facet records its revlog row', async () => {
    const userId = `it-kanji-facets-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgKanjiSrsStore();
    const { db } = getDbClient();
    const now = new Date();
    await store.enroll(userId, [HITO], null, now);

    // review #1 (the rotation): meaning
    const r1 = await store.submit(
      userId,
      { kanjiId: HITO, mode: 'meaning', rating: 'good', clientReviewId: crypto.randomUUID() },
      now,
    );
    expect(r1.outcome).toBe('applied');
    // review #2 (the rotation): reading — one day later, due again
    await db
      .update(kanjiSrsCards)
      .set({ card: { ...(await store.listCards(userId))[0]!.card, due: new Date(now.getTime() + 86_400_000) } })
      .where(and(eq(kanjiSrsCards.userId, userId), eq(kanjiSrsCards.kanjiId, HITO)));
    const r2 = await store.submit(
      userId,
      { kanjiId: HITO, mode: 'reading', rating: 'good', clientReviewId: crypto.randomUUID() },
      new Date(now.getTime() + 86_400_000),
    );
    expect(r2.outcome).toBe('applied');

    const cards = await store.listCards(userId);
    expect(cards).toHaveLength(1); // ONE card — never a per-facet row
    const card = cards[0]!;
    expect(card.card.reps).toBe(2); // the single schedule advanced TWICE (once per graded review)
    expect(card.modeStats.meaning!.timesSeen).toBe(1); // the facet history
    expect(card.modeStats.reading!.timesSeen).toBe(1);
    expect(card.modeStats.writing).toBeUndefined(); // never graded — never a row
    expect(card.phase).toBe('adaptive'); // from the third review the selector adapts

    // the revlog rows carry the SERVED facet + before/after
    const logs = await db.select().from(kanjiSrsRevlogs).where(eq(kanjiSrsRevlogs.userId, userId));
    expect(logs).toHaveLength(2);
    expect(new Set(logs.map((l) => l.mode))).toEqual(new Set(['meaning', 'reading']));
  });

  it('submit is idempotent on clientReviewId; an unknown kanji is honest', async () => {
    const userId = `it-kanji-idem-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgKanjiSrsStore();
    const now = new Date();
    await store.enroll(userId, [KUNI], null, now);
    const id = crypto.randomUUID();
    await store.submit(userId, { kanjiId: KUNI, mode: 'meaning', rating: 'good', clientReviewId: id }, now);
    const dup = await store.submit(userId, { kanjiId: KUNI, mode: 'meaning', rating: 'easy', clientReviewId: id }, now);
    expect(dup.outcome).toBe('duplicate');
    expect((await store.listCards(userId))[0]!.card.reps).toBe(1); // one rating = one FSRS answer

    const unknown = await store.submit(
      userId,
      { kanjiId: 'kj-does-not-exist', mode: 'meaning', rating: 'good', clientReviewId: crypto.randomUUID() },
      now,
    );
    expect(unknown.outcome).toBe('unknown_kanji');
  });

  it('the coverage rows materialize WITHOUT touching the schedule (idempotent)', async () => {
    const userId = `it-kanji-cov-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgKanjiSrsStore();
    const now = new Date();
    await store.enroll(userId, [HITO], null, now);
    const before = (await store.listCards(userId))[0]!;
    await store.ensureCoverageKanjiModes(userId, now);
    const after = (await store.listCards(userId))[0]!;
    expect(after.card.due.getTime()).toBe(before.card.due.getTime()); // never a due reset
    expect(new Set(Object.keys(after.modeStats))).toEqual(new Set(KANJI_SRS_MODES));
    await store.ensureCoverageKanjiModes(userId, now); // idempotent
    expect((await store.listCards(userId))[0]!.card.reps).toBe(0);
  });

  it('the legacy kj-rec/kj-wri pair carries onto the ONE card — recognition lands on MEANING', async () => {
    const userId = `it-kanji-legacy-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgKanjiSrsStore();
    const { db } = getDbClient();
    const now = new Date();
    // seed the legacy pair the way the old queue did (direct fsrs_cards rows)
    const { getFsrsReviewStore } = await import('@/lib/poc/stores');
    const legacy = getFsrsReviewStore();
    await legacy.enroll(
      userId,
      [
        { itemId: `kj-rec-${HITO}`, kind: 'kj-rec', wave: 1, enrollStationSlug: 'stn-fm01-23-kanji' },
        { itemId: `kj-wri-${HITO}`, kind: 'kj-wri', wave: 2, enrollStationSlug: 'stn-fm01-23-kanji' },
      ],
      now,
    );
    await legacy.submit(userId, { itemId: `kj-rec-${HITO}`, rating: 'good', clientReviewId: crypto.randomUUID() }, now);
    await legacy.submit(userId, { itemId: `kj-wri-${HITO}`, rating: 'good', clientReviewId: crypto.randomUUID() }, now);

    const migrated = await store.migrateLegacyKanjiCards(userId, now);
    expect(migrated.migrated).toEqual([HITO]);
    const cards = await store.listCards(userId);
    expect(cards).toHaveLength(1); // ONE kanji card (never two schedules)
    const card = cards[0]!;
    expect(card.card.reps).toBe(1); // the recognition schedule carried
    expect(card.modeStats.meaning!.timesSeen).toBe(1); // recognition → meaning (the same direction)
    expect(card.modeStats.writing!.timesSeen).toBe(1); // the writing history carried too
    // both legacy rows retire — the old queue stops serving them
    const retired = await db
      .select({ kind: fsrsCards.kind })
      .from(fsrsCards)
      .where(and(eq(fsrsCards.userId, userId), inArray(fsrsCards.itemId, [`kj-rec-${HITO}`, `kj-wri-${HITO}`])));
    expect(retired.every((r) => r.kind.endsWith('-migrated'))).toBe(true);
    // idempotent: re-migration duplicates nothing
    expect((await store.migrateLegacyKanjiCards(userId, now)).migrated).toEqual([]);
    expect(await store.listCards(userId)).toHaveLength(1);
  });
});
