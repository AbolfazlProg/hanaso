/**
 * KANA WORD-LEVEL SRS — real PostgreSQL integration (owner mission 2026-12-11).
 *
 * Runs only in the integration suite (CI's PostgreSQL 18 service). It pins:
 *  - one row per kana carries ONE word-level `card` and NO per-dimension map;
 *  - a graded mode advances the KANA card and records the mode's history;
 *  - the revlog stores the word card before/after;
 *  - the queue's due count is PRIMARY kana while the queue carries the
 *    coverage assessment turns;
 *  - the migration mapping reads the real revlog rows and loses none.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { kanaSrsCards, kanaSrsRevlogs } from '../../db/schema';
import { PgKanaSrsStore } from '@/modules/kana-srs/store';
import { migrateKanaToWordLevel } from '@/modules/vocab-srs/word-level-migration';

beforeAll(async () => {
  await ensureTestDatabase();
});

describe('Pg kana word-level SRS (real PostgreSQL)', () => {
  it('one kana = one card; a mode grade advances the KANA card and keeps its own history', async () => {
    const userId = `it-kana-word-level-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgKanaSrsStore();
    const { db } = getDbClient();
    const now = new Date();
    await store.enroll(userId, ['hira-a', 'hira-i'], 'stn-kana-h1', now);

    /* ONE QUEUE LAW (2026-12-14): ONE entry per kana per due occasion —
     * the served method rides the entry (recognition first); the four modes
     * live on the kana's ONE card, not in the queue. */
    const { entries, dueCount } = await store.listDueQueueWithCount(userId, now, 50);
    expect(entries).toHaveLength(2);
    expect(entries.every((e) => e.dimension === 'recognition')).toBe(true);
    expect(dueCount).toBe(2); // TWO primary review items

    const out = await store.submit(
      userId,
      {
        kanaId: 'hira-a',
        dimension: 'recognition',
        rating: 'again',
        clientReviewId: crypto.randomUUID(),
      },
      now,
    );
    expect(out.outcome).toBe('applied');
    expect(out.stateAfter).toBe(1);

    const cards = await store.listCards(userId);
    expect(cards).toHaveLength(2);
    const hiraA = cards.find((c) => c.kanaId === 'hira-a')!;
    expect(hiraA.card.reps).toBe(1);
    expect(hiraA.card.state).toBe(1);
    expect(hiraA.dimensionStats.recognition!.againCount).toBeGreaterThan(0);
    expect(hiraA).not.toHaveProperty('dimensions');

    const [row] = await db.select().from(kanaSrsCards).where(eq(kanaSrsCards.userId, userId));
    const hiraARow = row!;
    expect(hiraARow.card).not.toBeNull();
    expect(hiraARow.legacyDimensions).toBeNull();
    const revlogs = await db.select().from(kanaSrsRevlogs).where(eq(kanaSrsRevlogs.userId, userId));
    expect(revlogs).toHaveLength(1);
    expect((revlogs[0]!.cardAfter as { state?: number }).state).toBe(1);
  });

  it('the kana migration mapping reads the real revlog rows and loses none', async () => {
    const userId = `it-kana-word-level-mig-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    const now = new Date();
    const t1 = new Date(now.getTime() - 86_400_000);
    const t2 = new Date(now.getTime() - 3_600_000);
    const kanaCard = {
      state: 0 as const,
      stability: 0,
      difficulty: 0,
      due: now,
      last_review: undefined,
      reps: 0,
      lapses: 0,
      elapsed_days: 0,
      scheduled_days: 0,
      learning_steps: 0,
    };
    await db
      .insert(kanaSrsCards)
      .values({
        userId,
        kanaId: 'hira-a',
        enrolledStation: 'stn-kana-h1',
        card: null,
        dimensions: { recognition: { ...kanaCard, reps: 1, due: t1 } },
        introducedAt: { recognition: t1.toISOString() },
        dimensionStats: {},
        phase: 'coverage',
      })
      .onConflictDoNothing();
    await db.insert(kanaSrsRevlogs).values([
      {
        userId,
        kanaId: 'hira-a',
        dimension: 'recognition',
        clientReviewId: crypto.randomUUID(),
        rating: 'good',
        grade: 3,
        cardBefore: kanaCard,
        cardAfter: { ...kanaCard, reps: 1, state: 1 as const, due: t2 },
        dueAfter: t2,
        reviewedAt: t1,
      },
      {
        userId,
        kanaId: 'hira-a',
        dimension: 'listening',
        clientReviewId: crypto.randomUUID(),
        rating: 'hard',
        grade: 2,
        cardBefore: { ...kanaCard, reps: 1, state: 1 as const },
        cardAfter: { ...kanaCard, reps: 2, state: 1 as const, due: now },
        dueAfter: now,
        reviewedAt: t2,
      },
    ]);

    const [row] = await db.select().from(kanaSrsCards).where(eq(kanaSrsCards.userId, userId));
    const revlogs = await db.select().from(kanaSrsRevlogs).where(eq(kanaSrsRevlogs.userId, userId));
    const result = migrateKanaToWordLevel({
      kanaId: 'hira-a',
      dimensions: (row!.dimensions ?? {}) as never,
      revlogs: revlogs.map((r: { dimension: string; rating: string; reviewedAt: Date; cardBefore: unknown }) => ({
        dimension: r.dimension,
        rating: r.rating as 'again' | 'hard' | 'good' | 'easy',
        reviewedAt: new Date(r.reviewedAt),
        cardBefore: r.cardBefore as never,
      })),
      introducedAt: row!.introducedAt ?? {},
      now,
    });
    expect(result.strategy).toBe('replay-revlogs');
    expect(result.revlogCount).toBe(2);
    expect(result.card.reps).toBe(2);
    expect(result.dimensionStats.recognition!.timesSeen).toBe(1);
    expect(result.dimensionStats.listening!.hardCount).toBeGreaterThan(0);
    // the source rows are untouched — the migration is a read + new columns
    const [after] = await db.select().from(kanaSrsCards).where(eq(kanaSrsCards.userId, userId));
    expect(after!.card).toBeNull();
    expect(after!.dimensions).toEqual(row!.dimensions);
  });
});
