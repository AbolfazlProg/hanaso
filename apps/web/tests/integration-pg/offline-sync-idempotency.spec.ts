/**
 * CP4 (SYNC RELIABILITY, 2026-12-24) — the IndexedDB⇄PostgreSQL COMPARISON.
 *
 * The owner's acceptance law: an offline operation persisted in the client's
 * IndexedDB pending queue must land in PostgreSQL EXACTLY ONCE — no matter
 * how many times the replay runs (the page's sync, the service worker's
 * Background Sync, a manual retry — they may all fire). Pinned on the real
 * PostgreSQL 18:
 *
 *  1. REVIEW replay: the same clientReviewId submitted twice → applied then
 *     duplicate; `vocab_srs_revlogs` holds EXACTLY ONE row for the id and
 *     the card's schedule moved ONCE;
 *  2. STATION writing-practice: the same clientEventId posted twice →
 *     recorded then duplicate; `learning_events` holds EXACTLY ONE row for
 *     the id (the route's dedupe guard, CP3's queueable station events).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { and, eq, sql } from 'drizzle-orm';

import { resetDbClientForTests, getDbClient } from '@/db/client';
import { resetStoresForTests } from '@/lib/poc/stores';
import { PgVocabSrsStore } from '@/modules/vocab-srs/store';
import { lessons, learningEvents, stationProgress, vocabSrsCards, vocabSrsRevlogs } from '../../db/schema';
import { ensureTestDatabase } from './helpers';
import { POST as postStation } from '@/app/api/curriculum/station/route';
import { LEARNER_COOKIE_NAME } from '@/lib/learner/server';
import { signSessionTokenSync } from '@/lib/learner/session-node';

const USER = '5f5f5f5f-1111-4222-8333-444444444444';
const STATION = 'stn-fm01-02-vocab';
const WORD = 'voc-watashi';
/* the cookie carries the SAME learner id the spec writes rows for */
const QA_COOKIE = `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(USER)}`;

function stationPost(body: unknown): Request {
  return new Request('http://localhost/api/curriculum/station', {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: QA_COOKIE },
    body: JSON.stringify(body),
  });
}

beforeAll(async () => {
  await ensureTestDatabase();
  resetDbClientForTests();
  resetStoresForTests();
});

afterAll(async () => {
  resetStoresForTests();
  resetDbClientForTests(); // ends the app pool
});

describe('CP4 — the review replay lands in PostgreSQL EXACTLY ONCE', () => {
  it('the same clientReviewId: applied → duplicate; ONE revlog row; the schedule moved once', async () => {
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
    await store.enroll(USER, [WORD], STATION, new Date());

    /* the offline flow: the SAME op (same clientReviewId) replays twice —
     * the page sync and the service worker's Background Sync may both fire */
    const op = {
      wordId: WORD,
      facet: 'recognition' as const,
      rating: 'good' as const,
      clientReviewId: 'd94c3f2a-1111-4222-8333-444444444444',
    };
    const first = await store.submit(USER, op, new Date());
    const second = await store.submit(USER, op, new Date());
    const third = await store.submit(USER, op, new Date());
    expect(first.outcome).toBe('applied');
    expect(second.outcome).toBe('duplicate');
    expect(third.outcome).toBe('duplicate');

    /* PostgreSQL — the actual rows (the IndexedDB⇄PG comparison): */
    const revlogRows = await db
      .select()
      .from(vocabSrsRevlogs)
      .where(eq(vocabSrsRevlogs.clientReviewId, op.clientReviewId));
    expect(revlogRows).toHaveLength(1); // EXACTLY once
    const cardRows = await db
      .select()
      .from(vocabSrsCards)
      .where(and(eq(vocabSrsCards.userId, USER), eq(vocabSrsCards.wordId, WORD)));
    expect(cardRows).toHaveLength(1);
    expect(cardRows[0]!.card?.reps).toBe(1); // the rating applied exactly once
  });
});

describe('CP4 — the station writing-practice replay lands EXACTLY ONCE', () => {
  it('the same clientEventId: recorded → duplicate; ONE learning_events row', async () => {
    const { db } = getDbClient();
    const clientEventId = 'cp4-wp-11111111-2222-4333-8444-555555555555';
    await db.execute(sql`delete from app.learning_events where props ->> 'clientEventId' = ${clientEventId}`);

    /* the kana chapter's vowels station TEACHES あ (its kana-card glyph) — the
     * writing-practice guard requires the character to belong to the station;
     * its one prerequisite (the orientation station) is completed directly. */
    const { db: db2 } = getDbClient();
    const [orientation] = await db2
      .select({ id: lessons.id })
      .from(lessons)
      .where(eq(lessons.slug, 'stn-kana-01-orientation'));
    expect(orientation).toBeTruthy();
    await db2.delete(stationProgress).where(eq(stationProgress.userId, USER));
    await db2.insert(stationProgress).values({
      userId: USER,
      stationId: orientation!.id,
      status: 'completed',
      completedAt: new Date(),
    });

    const body = {
      action: 'writing-practice',
      chapterSlug: 'kana-foundation-01',
      stationSlug: 'stn-kana-02-hira-vowels',
      character: 'あ',
      mode: 'guided',
      verdict: 'clean',
      strokesTotal: 3,
      strokesFirstTry: 3,
      totalMistakes: 0,
      hintsShown: 0,
      completed: true,
      durationMs: 45000,
      clientEventId,
    };

    /* the offline replay: the SAME body twice (the SW replay + the page sync) */
    const first = await postStation(stationPost(body));
    const second = await postStation(stationPost(body));
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    const firstJson = (await first.json()) as { data?: { duplicate?: boolean } };
    const secondJson = (await second.json()) as { data?: { duplicate?: boolean } };
    expect(firstJson.data?.duplicate).toBeFalsy();
    expect(secondJson.data?.duplicate).toBe(true);

    /* PostgreSQL — exactly one event row for the id */
    const rows = await db
      .select({ id: learningEvents.id, props: learningEvents.props })
      .from(learningEvents)
      .where(sql`${learningEvents.props} ->> 'clientEventId' = ${clientEventId}`);
    expect(rows).toHaveLength(1);
  });
});
