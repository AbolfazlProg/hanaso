/**
 * PHASE-3 CP-2 — the offline pack on REAL data.
 *
 * The route builds its pack from `loadReviewSessionView` — the SAME session
 * view the online page renders. This spec pins that path on the migrated +
 * seeded Postgres database: a learner with a completed teaching station gets
 * a pack whose entries are the real resolved vocab cards, and the date-safe
 * round-trip keeps the FSRS schedule's Date intact (the local preview source).
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';

import { resetDbClientForTests, getDbClient } from '@/db/client';
import { resetStoresForTests } from '@/lib/poc/stores';
import { loadReviewSessionView } from '@/app/review/session-view';
import { parseDates, stringifyDates } from '@/modules/offline/serialize';
import type { OfflineReviewPack } from '@/modules/offline/types';
import { PgVocabSrsStore } from '@/modules/vocab-srs/store';
import { lessons, stationProgress, vocabSrsCards } from '../../db/schema';
import { ensureTestDatabase } from './helpers';

const USER = 'p3-offline-pack-user';
const STATION = 'stn-fm01-02-vocab';
const WORD = 'voc-watashi';

beforeAll(async () => {
  await ensureTestDatabase();
  resetDbClientForTests();
  resetStoresForTests();
});

describe('offline pack — the same session view + a date-safe envelope', () => {
  it('carries the real resolved vocab card and a live FSRS schedule through the round-trip', async () => {
    const { db } = getDbClient();
    const [lesson] = await db.select({ id: lessons.id }).from(lessons).where(eq(lessons.slug, STATION));
    expect(lesson).toBeTruthy();

    await db.delete(vocabSrsCards).where(eq(vocabSrsCards.userId, USER));
    await db.delete(stationProgress).where(eq(stationProgress.userId, USER));
    await db.insert(stationProgress).values({
      userId: USER,
      stationId: lesson!.id,
      status: 'completed',
      completedAt: new Date(),
    });

    const store = new PgVocabSrsStore();
    const now = new Date();
    await store.enroll(USER, [WORD], STATION, now);

    const view = await loadReviewSessionView(USER, 'vocab');
    expect(view.loadFailed).toBe(false);
    expect(view.entries.length).toBeGreaterThan(0);
    const entry = view.entries[0]!;
    expect(entry.kind).toBe('vocab');
    expect(entry.vocabCard?.wordId).toBe(WORD);
    expect(entry.vocabCard?.schedule).toBeTruthy();

    const pack: OfflineReviewPack = {
      filter: 'vocab',
      entries: view.entries,
      primaryOrder: view.primaryOrder,
      primaryTotal: view.primaryTotal,
      absoluteIndices: view.absoluteIndices,
      preparedAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + 7 * 24 * 3600 * 1000).toISOString(),
    };
    const revived = parseDates<OfflineReviewPack>(stringifyDates(pack));
    const schedule = revived.entries[0]?.vocabCard?.schedule;
    expect(schedule).toBeTruthy();
    expect(schedule?.due).toBeInstanceOf(Date); // the local FSRS preview source
    expect(revived.entries[0]?.vocabCard?.wordId).toBe(WORD);
  });
});
