/**
 * WORD-LEVEL SRS — real PostgreSQL integration (owner mission 2026-12-11).
 *
 * Runs only in the integration suite (CI's PostgreSQL 18 service). It pins the
 * persistence contract that the InMemory twin cannot prove:
 *  - one row per word carries ONE word-level `card` and NO per-facet map;
 *  - a graded mode advances the WORD card and records the mode's history;
 *  - the revlog stores the word card before/after (never a per-facet schedule);
 *  - the queue's due count is PRIMARY words while the queue carries the
 *    coverage assessment turns;
 *  - the migration mapping reads the real revlog rows and loses none.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { lessons, stationProgress, vocabSrsCards, vocabSrsRevlogs } from '../../db/schema';
import { PgVocabSrsStore } from '@/modules/vocab-srs/store';
import { migrateWordToWordLevel } from '@/modules/vocab-srs/word-level-migration';

beforeAll(async () => {
  await ensureTestDatabase();
});

describe('Pg word-level SRS (real PostgreSQL)', () => {
  it('one word = one card; a mode grade advances the WORD card and keeps its own history', async () => {
    const userId = `it-word-level-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    const [lesson] = await db.select().from(lessons).where(eq(lessons.slug, 'stn-fm01-02-vocab')).limit(1);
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

    const store = new PgVocabSrsStore();
    const now = new Date();
    await store.enroll(userId, ['voc-watashi'], 'stn-fm01-02-vocab', now);

    /* ONE QUEUE LAW (2026-12-14): ONE entry per word per due occasion — the
     * served method (recognition first) rides the entry. */
    const { entries, dueCount } = await store.listDueQueueWithCount(userId, now, 50);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.facet).toBe('recognition');
    expect(dueCount).toBe(1); // ONE primary review item

    const out = await store.submit(
      userId,
      {
        wordId: 'voc-watashi',
        facet: 'recognition',
        rating: 'again',
        clientReviewId: crypto.randomUUID(),
      },
      now,
    );
    expect(out.outcome).toBe('applied');
    expect(out.stateAfter).toBe(1);

    const cards = await store.listCards(userId);
    expect(cards).toHaveLength(1);
    expect(cards[0]!.card.reps).toBe(1);
    expect(cards[0]!.card.state).toBe(1);
    expect(cards[0]!.facetStats.recognition!.againCount).toBeGreaterThan(0);
    expect(cards[0]).not.toHaveProperty('facets');

    const [row] = await db.select().from(vocabSrsCards).where(eq(vocabSrsCards.userId, userId));
    expect(row!.card).not.toBeNull();
    expect(row!.legacyFacets).toBeNull(); // a fresh row has no pre-migration map
    const revlogs = await db.select().from(vocabSrsRevlogs).where(eq(vocabSrsRevlogs.userId, userId));
    expect(revlogs).toHaveLength(1);
    expect((revlogs[0]!.cardAfter as { state?: number }).state).toBe(1);
  });

  it('the migration mapping reads the real revlog rows and loses none of them', async () => {
    const userId = `it-word-level-mig-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    const now = new Date();
    const t1 = new Date(now.getTime() - 86_400_000);
    const t2 = new Date(now.getTime() - 3_600_000);
    const wordCard = {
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
      .insert(vocabSrsCards)
      .values({
        userId,
        wordId: 'voc-watashi',
        enrolledStation: 'stn-fm01-02-vocab',
        card: null,
        facets: { recognition: { ...wordCard, reps: 1, due: t1 } },
        introducedAt: { recognition: t1.toISOString() },
        facetStats: {},
        phase: 'coverage',
      })
      .onConflictDoNothing();
    await db.insert(vocabSrsRevlogs).values([
      {
        userId,
        wordId: 'voc-watashi',
        facet: 'recognition',
        clientReviewId: crypto.randomUUID(),
        rating: 'good',
        grade: 3,
        cardBefore: wordCard,
        cardAfter: { ...wordCard, reps: 1, state: 1 as const, due: t2 },
        dueAfter: t2,
        reviewedAt: t1,
      },
      {
        userId,
        wordId: 'voc-watashi',
        facet: 'listening',
        clientReviewId: crypto.randomUUID(),
        rating: 'hard',
        grade: 2,
        cardBefore: { ...wordCard, reps: 1, state: 1 },
        cardAfter: { ...wordCard, reps: 2, state: 1 as const, due: now },
        dueAfter: now,
        reviewedAt: t2,
      },
    ]);

    const [row] = await db.select().from(vocabSrsCards).where(eq(vocabSrsCards.userId, userId));
    const revlogs = await db
      .select()
      .from(vocabSrsRevlogs)
      .where(eq(vocabSrsRevlogs.userId, userId))
      .orderBy(vocabSrsRevlogs.reviewedAt);
    const result = migrateWordToWordLevel({
      wordId: 'voc-watashi',
      facets: (row!.facets ?? {}) as never,
      revlogs: revlogs.map((r: { facet: string; rating: string; reviewedAt: Date; cardBefore: unknown }) => ({
        facet: r.facet,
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
    expect(result.facetStats.recognition!.timesSeen).toBe(1);
    expect(result.facetStats.listening!.hardCount).toBeGreaterThan(0);
    // the source rows are untouched — the migration is a read + new columns
    const [after] = await db.select().from(vocabSrsCards).where(eq(vocabSrsCards.userId, userId));
    expect(after!.card).toBeNull();
    expect(after!.facets).toEqual(row!.facets);
  });
});
