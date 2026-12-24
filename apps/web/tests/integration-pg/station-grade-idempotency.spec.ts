/**
 * UX/OFFLINE/PERF/REVIEW CP-3 — REAL-PostgreSQL integration: the offline
 * grade dedupe + the offline walk's completion, end to end.
 *
 * Covers what the unit suite cannot:
 * - migration 0026 landed: app.station_client_events with the
 *   UNIQUE(learner_id, client_event_id) dedupe index;
 * - the station route's `grade`/`grade-block` actions honor clientWalkEventId:
 *   the FIRST replay applies the side effects (attempt increment), a duplicate
 *   is a spent no-op answering `already: true` — a replayed offline walk can
 *   never double-count an attempt;
 * - the FULL offline walk replay (progress anchors + graded answers + the
 *   complete) registers the completion with the honestly earned attempt
 *   count, and a second replay of the same events changes nothing
 *   (IndexedDB⇄PG convergence: each event applied exactly once).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Pool } from 'pg';
import { ensureTestDatabase } from './helpers';
import { POST as postStation } from '@/app/api/curriculum/station/route';
import { resetStoresForTests } from '@/lib/poc/stores';
import { resetDbClientForTests } from '@/db/client';
import { refreshContentMap } from '@/db/content-map';
import { LEARNER_COOKIE_NAME } from '@/lib/learner/server';
import { signSessionTokenSync } from '@/lib/learner/session-node';

/* a dedicated QA learner (the integration-suite cookie law — a REAL uuid,
 * the session token's verifier rejects non-uuid values) */
const QA_UUID = '47a913ad-5dcf-483f-861e-fcfbe5d8e61b'; // a real UUID (cp3 QA learner)
const QA_COOKIE = `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(QA_UUID)}`;

const CHAPTER = 'first-meeting-01';
/* the vocab station carries exercise blocks (the graded path under test) */
const STATION = 'stn-fm01-02-vocab';

interface GradeEnvelope {
  ok: boolean;
  data?: { outcome?: { correct: boolean }; already?: boolean };
  error?: { code?: string; message?: string };
}

function post(body: unknown): Request {
  return new Request('http://localhost/api/curriculum/station', {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: QA_COOKIE },
    body: JSON.stringify(body),
  });
}

async function json<T>(res: Response): Promise<T> {
  return (await res.json()) as T;
}

let pool: Pool | null = null;

beforeAll(async () => {
  const url = await ensureTestDatabase();
  pool = new Pool({ connectionString: url, max: 2 });
  resetDbClientForTests();
  resetStoresForTests();
  await refreshContentMap();
  /* the vocab station's prerequisite (the anchor) completes first — the honest
   * online walk reached it before the offline walk under test began. The
   * anchor itself carries an exercise block, so its no_graded_answers gate
   * needs one real graded answer first (the ONLINE path, no client id). */
  const { getChapter: getChapterForSetup } = await import('@/modules/curriculum/content');
  const chapterForSetup = getChapterForSetup(CHAPTER)!;
  const anchorStation = chapterForSetup.stations.find((s) => s.slug === 'stn-fm01-01-anchor')!;
  const anchorBlock = anchorStation.blocks.find((b) => b.kind === 'exercise') as { exerciseIds: string[] } | undefined;
  const anchorEx = chapterForSetup.exercises[anchorBlock!.exerciseIds[0]!]!;
  const anchorCorrect = anchorEx.options?.find((o) => o.id === anchorEx.correctOptionId);
  const anchorGrade = await json<{ ok: boolean }>(
    await postStation(
      post({
        action: 'grade',
        chapterSlug: CHAPTER,
        stationSlug: 'stn-fm01-01-anchor',
        exerciseId: anchorEx.id,
        attemptNo: 1,
        answer: { kind: 'option', optionId: anchorCorrect?.id ?? 'x' },
      }),
    ),
  );
  expect(anchorGrade.ok).toBe(true);
  const anchor = await json<{ ok: boolean }>(
    await postStation(
      post({ action: 'complete', chapterSlug: CHAPTER, stationSlug: 'stn-fm01-01-anchor', taskCompleted: true }),
    ),
  );
  expect(anchor.ok).toBe(true);
});

afterAll(async () => {
  resetStoresForTests();
  resetDbClientForTests();
  await pool?.end();
});

describe('migration 0026 — the station_client_events table', () => {
  it('exists with the UNIQUE(user_id, client_event_id) dedupe index', async () => {
    const { rows: idx } = await pool!.query(
      `select indexdef from pg_indexes where tablename = 'station_client_events'`,
    );
    const dedupe = idx.find((r: { indexdef: string }) => r.indexdef.includes('client_event_id'));
    expect(dedupe).toBeDefined();
    expect((dedupe as { indexdef: string }).indexdef).toContain('UNIQUE');
  });
});

describe('the offline walk replay — grades dedupe, completion registers once', () => {
  it('a grade with clientWalkEventId counts its attempt EXACTLY once', async () => {
    /* resolve a real practice exercise of this station from the chapter's
     * own bank (the same source the route validates against) */
    const { getChapter } = await import('@/modules/curriculum/content');
    const chapter = getChapter(CHAPTER)!;
    const station = chapter.stations.find((s) => s.slug === STATION)!;
    const block = station.blocks.find((b) => b.kind === 'exercise') as { exerciseIds: string[] } | undefined;
    expect(block).toBeDefined();
    const exerciseId = block!.exerciseIds[0]!;
    const exercise = chapter.exercises[exerciseId]!;
    expect(exercise.assessmentRole).toBe('practice');
    const correctOption = exercise.options?.find((o) => o.id === exercise.correctOptionId);

    /* first replay of the event — fresh: applies (attempt registered) */
    const first = await json<GradeEnvelope>(
      await postStation(
        post({
          action: 'grade',
          chapterSlug: CHAPTER,
          stationSlug: STATION,
          exerciseId,
          attemptNo: 1,
          answer: { kind: 'option', optionId: correctOption!.id },
          clientWalkEventId: 'cp3-grade-evt-0001',
        }),
      ),
    );
    expect(first.ok).toBe(true);
    expect(first.data?.outcome?.correct).toBe(true);
    expect(first.data?.already).toBeUndefined();

    /* duplicate replay of the SAME event — spent: already, no second attempt */
    const second = await json<GradeEnvelope>(
      await postStation(
        post({
          action: 'grade',
          chapterSlug: CHAPTER,
          stationSlug: STATION,
          exerciseId,
          attemptNo: 1,
          answer: { kind: 'option', optionId: correctOption!.id },
          clientWalkEventId: 'cp3-grade-evt-0001',
        }),
      ),
    );
    expect(second.ok).toBe(true);
    expect(second.data?.already).toBe(true);

    /* the dedupe ROW landed exactly once */
    const { rows: dedupeRows } = await pool!.query(
      `select count(*)::int as n from app.station_client_events
       where user_id = $1 and client_event_id = 'cp3-grade-evt-0001'`,
      [QA_UUID],
    );
    expect(dedupeRows[0]!.n).toBe(1);
  });

  it('the offline walk (anchors + graded answers + complete) registers the completion; a second replay changes nothing', async () => {
    const { getChapter } = await import('@/modules/curriculum/content');
    const chapter = getChapter(CHAPTER)!;
    const station = chapter.stations.find((s) => s.slug === STATION)!;
    const block = station.blocks.find((b) => b.kind === 'exercise') as { exerciseIds: string[] } | undefined;
    const exerciseId = block!.exerciseIds[0]!;
    const exercise = chapter.exercises[exerciseId]!;
    const correctOption = exercise.options?.find((o) => o.id === exercise.correctOptionId);

    /* the chronological offline replay: progress → grade → complete */
    const walk = [
      { action: 'enter', chapterSlug: CHAPTER, stationSlug: STATION },
      {
        action: 'grade',
        chapterSlug: CHAPTER,
        stationSlug: STATION,
        exerciseId,
        attemptNo: 1,
        answer: { kind: 'option', optionId: correctOption!.id },
        clientWalkEventId: 'cp3-walk-grade-1',
      },
      { action: 'complete', chapterSlug: CHAPTER, stationSlug: STATION, score: 1, taskCompleted: true },
    ];
    for (const event of walk) {
      const res = await json<
        GradeEnvelope & {
          data?: { stationSlug?: string; state?: { status?: string; attemptCount?: number }; already?: boolean };
        }
      >(await postStation(post(event)));
      expect(res.ok).toBe(true);
    }

    /* the completion registered with the honestly earned attempt count */
    const after = await pool!.query(
      `select sp.status, sp.attempt_count
       from app.station_progress sp join content.lessons l on l.id = sp.station_id
       where sp.user_id = $1 and l.slug = $2`,
      [QA_UUID, STATION],
    );
    expect(after.rows[0]!.status).toBe('completed');
    expect(after.rows[0]!.attempt_count).toBe(2); // the two grades above

    /* the second replay (the queue survived a crash) changes NOTHING */
    for (const event of walk) {
      await postStation(post(event));
    }
    const again = await pool!.query(
      `select sp.status, sp.attempt_count
       from app.station_progress sp join content.lessons l on l.id = sp.station_id
       where sp.user_id = $1 and l.slug = $2`,
      [QA_UUID, STATION],
    );
    expect(again.rows[0]!.attempt_count).toBe(2); // exactly once — never double
  });
});
