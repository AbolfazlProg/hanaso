/**
 * R4 — the Postgres eligibility gate on REAL data (owner mission 2026-12-10 §۲):
 * a word enters Review/Library/Preview/Review All/counters only when the SAME
 * learner has COMPLETED a station that teaches it. The in-memory DEV/TEST store
 * is intentionally permissive (unit tests pin the scheduler without a progress
 * table); production runs the Pg twin, so the law is pinned here against the
 * same migrated+seeded database the app uses.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';

import { resetDbClientForTests, getDbClient } from '@/db/client';
import { resetStoresForTests } from '@/lib/poc/stores';
import { PgVocabSrsStore } from '@/modules/vocab-srs/store';
import { lessons, stationProgress, vocabSrsCards } from '../../db/schema';
import { ensureTestDatabase } from './helpers';

const USER = 'r4-eligibility-user';
const STATION = 'stn-fm01-02-vocab';
const WORD = 'voc-watashi';

beforeAll(async () => {
  await ensureTestDatabase();
  resetDbClientForTests();
  resetStoresForTests();
});

describe('PgVocabSrsStore — R4 chapter-scope + completion gate', () => {
  it('hides a word whose teaching station is NOT completed, then admits it on completion', async () => {
    const { db } = getDbClient();
    const [lesson] = await db.select({ id: lessons.id }).from(lessons).where(eq(lessons.slug, STATION));
    expect(lesson).toBeTruthy();

    // clean slate for this test user (the test DB is shared across specs)
    await db.delete(vocabSrsCards).where(eq(vocabSrsCards.userId, USER));
    await db.delete(stationProgress).where(eq(stationProgress.userId, USER));
    await db.insert(stationProgress).values({
      userId: USER,
      stationId: lesson!.id,
      status: 'in_progress',
    });

    const store = new PgVocabSrsStore();
    const now = new Date();
    await store.enroll(USER, [WORD], STATION, now);

    // the row exists, but the station is not completed → invisible everywhere
    expect(await store.listCards(USER)).toEqual([]);
    expect((await store.listDueQueueWithCount(USER, now, 50)).entries).toEqual([]);

    // the SAME learner completes the station → the word becomes eligible
    await db
      .update(stationProgress)
      .set({ status: 'completed', completedAt: now })
      .where(eq(stationProgress.userId, USER));

    expect((await store.listCards(USER)).map((c) => c.wordId)).toEqual([WORD]);
    expect((await store.listDueQueueWithCount(USER, now, 50)).entries.length).toBeGreaterThan(0);

    await db.delete(vocabSrsCards).where(eq(vocabSrsCards.userId, USER));
    await db.delete(stationProgress).where(eq(stationProgress.userId, USER));
  });
});
