/**
 * TASK-HANASO-27 — integrated-practice integration tests.
 *
 * Practice runs INSIDE the learning journey through the ONE station engine
 * (2026-12 rebuild: the old stn-kana-p1..p4 became the in-walk review
 * stations — 05-review-aks / 09-review-tn in ch01, plus the expansion's
 * practice stations). These tests pin the integration contract:
 *   1. /api/practice GET status is healthy (the hub surface) and reports the
 *      practice/review CORE stations of BOTH kana chapters; the POST session
 *      engine is GONE (405).
 *   2. Completing a practice station is IDEMPOTENT through the station API
 *      (sequential replay + concurrent duplicate → `already`, single fold).
 *   3. Prerequisite truth: stn-kana-05-review-aks stays locked until
 *      stn-kana-04-hira-sa is completed (server rejects completion of a
 *      locked practice station).
 *   4. Learner isolation: one learner's practice completion never appears in
 *      another learner's status.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { GET as getPracticeStatus } from '@/app/api/practice/route';
import { POST as postStation, GET as getStation } from '@/app/api/curriculum/station/route';
import { resetStoresForTests } from '@/lib/poc/stores';
import { firstExerciseOf } from '../helpers/grade-first';
import { signSessionTokenSync } from '@/lib/learner/session-node';

const BASE = 'http://localhost/api/practice';
const CH = 'kana-foundation-01';

/** Real per-browser learner ids (cookie-signed). */
const QA = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee';
const QB = '11111111-2222-4333-8444-555555555555';
const QA_COOKIE = `hanaso_lid=${signSessionTokenSync(QA)}`;
const QB_COOKIE = `hanaso_lid=${signSessionTokenSync(QB)}`;

beforeEach(() => {
  resetStoresForTests();
});

function get(cookie: string = QA_COOKIE): Request {
  return new Request(BASE, { headers: { cookie } });
}
function stationPost(body: unknown, cookie: string = QA_COOKIE): Request {
  return new Request('http://localhost/api/curriculum/station', {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie },
    body: JSON.stringify(body),
  });
}
async function statusBody(res: Response): Promise<Record<string, unknown>> {
  const json = (await res.json()) as { ok: boolean; data?: Record<string, unknown> };
  expect(json.ok).toBe(true);
  return json.data ?? {};
}

/** Walk the prerequisite chain honestly (each station completes → next unlocks).
 * 01-orientation completes by VIEWING (viewed criterion); the row lessons are
 * task_completed → the payload must carry taskCompleted: true (same as the
 * real runner sends). */
async function completeChain(learnerCookie: string, slugs: string[]) {
  for (const slug of slugs) {
    /* TASK-29 M1: stations with exercise blocks need one server-graded answer
     * before `complete` (the completion guard) — the honest walk shape. */
    const first = firstExerciseOf(slug);
    if (first) {
      const graded = await postStation(
        stationPost(
          {
            action: 'grade',
            chapterSlug: CH,
            stationSlug: slug,
            exerciseId: first.exerciseId,
            attemptNo: 1,
            answer: { kind: 'option', optionId: first.correctOptionId },
          },
          learnerCookie,
        ),
      );
      expect(graded.status, `grade ${slug}`).toBe(200);
    }
    const res = await postStation(
      stationPost(
        { action: 'complete', chapterSlug: CH, stationSlug: slug, score: 1, taskCompleted: true },
        learnerCookie,
      ),
    );
    expect(res.status, `prereq complete ${slug}`).toBe(200);
  }
}

describe('TASK-27 — the /practice hub surface (status-only)', () => {
  it('GET status reports the integrated practice stations (journey links)', async () => {
    const res = await getPracticeStatus(get());
    expect(res.status).toBe(200);
    const data = await statusBody(res);
    const stations = data.practiceStations as { stationSlug: string; href: string; completed: boolean }[];
    // the honest 2026-12 hub: the practice/review CORE stations of BOTH kana
    // chapters, in chapter order (ch01's four, then the expansion's five).
    expect(stations.map((s) => s.stationSlug)).toEqual([
      'stn-kana-05-review-aks',
      'stn-kana-09-review-tn',
      'stn-kana-17-hira-reading',
      'stn-kana-30-reading',
      'stn-kxp-01-readiness',
      'stn-kxp-08-review-voiced',
      'stn-kxp-13-review-yoon',
      'stn-kxp-25-reading',
      'stn-kxp-26-final-task',
    ]);
    for (const s of stations) {
      const chapterSlug = s.stationSlug.startsWith('stn-kxp-') ? 'kana-expansion-01' : 'kana-foundation-01';
      expect(s.href).toBe(`/learn/${chapterSlug}/journey/${s.stationSlug}`);
    }
  });

  it('the parallel session engine is retired: the route module exports GET only (no POST handler)', async () => {
    // architectural assertion: the generate/answer/complete surface is gone.
    const route = await import('@/app/api/practice/route');
    expect(typeof route.GET).toBe('function');
    expect('POST' in route).toBe(false);
  });

  it('guest (unsigned cookie) never reaches the practice surface', async () => {
    const res = await getPracticeStatus(new Request(BASE, { headers: { cookie: 'hanaso_lid=unsigned' } }));
    expect(res.status).toBe(401);
  });
});

describe('TASK-27 — practice-station completion via the ONE station engine', () => {
  it('05-review-aks completes only after its prerequisite 04-hira-sa; sequential replay is idempotent (already)', async () => {
    // completing the review while locked → 409 with the prerequisite list
    const locked = await postStation(
      stationPost({ action: 'complete', chapterSlug: CH, stationSlug: 'stn-kana-05-review-aks' }),
    );
    expect(locked.status).toBe(409);

    await completeChain(QA_COOKIE, [
      'stn-kana-01-orientation',
      'stn-kana-02-hira-vowels',
      'stn-kana-03-hira-ka',
      'stn-kana-04-hira-sa',
    ]);

    /* TASK-29 M1: the review station carries exercise blocks — one honest
     * grade first. */
    const p1First = firstExerciseOf('stn-kana-05-review-aks')!;
    const p1Graded = await postStation(
      stationPost({
        action: 'grade',
        chapterSlug: CH,
        stationSlug: 'stn-kana-05-review-aks',
        exerciseId: p1First.exerciseId,
        attemptNo: 1,
        answer: { kind: 'option', optionId: p1First.correctOptionId },
      }),
    );
    expect(p1Graded.status).toBe(200);
    const first = await postStation(
      stationPost({
        action: 'complete',
        chapterSlug: CH,
        stationSlug: 'stn-kana-05-review-aks',
        score: 1,
        taskCompleted: true,
      }),
    );
    expect(first.status).toBe(200);

    // sequential replay → already, never re-registered
    const replay = await postStation(
      stationPost({
        action: 'complete',
        chapterSlug: CH,
        stationSlug: 'stn-kana-05-review-aks',
        score: 1,
        taskCompleted: true,
      }),
    );
    expect(replay.status).toBe(200);
    const body2 = (await replay.json()) as { data?: { already?: boolean } };
    expect(body2.data?.already).toBe(true);

    // the hub now reports the review station completed
    const status = await statusBody(await getPracticeStatus(get()));
    const p1 = (status.practiceStations as { stationSlug: string; completed: boolean }[]).find(
      (s) => s.stationSlug === 'stn-kana-05-review-aks',
    )!;
    expect(p1.completed).toBe(true);
  });

  it('a CONCURRENT duplicate complete never double-registers (single completion state)', async () => {
    await completeChain(QA_COOKIE, [
      'stn-kana-01-orientation',
      'stn-kana-02-hira-vowels',
      'stn-kana-03-hira-ka',
      'stn-kana-04-hira-sa',
    ]);
    /* TASK-29 M1: the review station carries exercise blocks — one honest
     * grade before the race. */
    const p1First = firstExerciseOf('stn-kana-05-review-aks')!;
    const p1Graded = await postStation(
      stationPost({
        action: 'grade',
        chapterSlug: CH,
        stationSlug: 'stn-kana-05-review-aks',
        exerciseId: p1First.exerciseId,
        attemptNo: 1,
        answer: { kind: 'option', optionId: p1First.correctOptionId },
      }),
    );
    expect(p1Graded.status).toBe(200);
    const [a, b] = await Promise.all([
      postStation(
        stationPost({
          action: 'complete',
          chapterSlug: CH,
          stationSlug: 'stn-kana-05-review-aks',
          score: 1,
          taskCompleted: true,
        }),
      ),
      postStation(
        stationPost({
          action: 'complete',
          chapterSlug: CH,
          stationSlug: 'stn-kana-05-review-aks',
          score: 1,
          taskCompleted: true,
        }),
      ),
    ]);
    expect(a.status).toBe(200);
    expect(b.status).toBe(200);
    const states = await Promise.all([a, b].map(async (r) => (await r.json()) as { data?: { already?: boolean } }));
    // at most one idempotent 'already' among the two raced responses
    const alreadyCount = states.filter((s) => s.data?.already).length;
    expect(alreadyCount).toBeLessThanOrEqual(1);

    // the walk store settles on exactly ONE completed state for the review
    // station (the row is an upsert keyed uuidV5('lesson:<station>') — never
    // duplicated)
    const getRes = await getStation(
      new Request(`http://localhost/api/curriculum/station?chapter=${CH}&station=stn-kana-05-review-aks`, {
        headers: { cookie: QA_COOKIE },
      }),
    );
    const getBody = (await getRes.json()) as { data?: { state?: { status?: string } } };
    expect(getBody.data?.state?.status).toBe('completed');
  });

  it('learner isolation: QB never sees QA’s practice progress', async () => {
    await completeChain(QA_COOKIE, [
      'stn-kana-01-orientation',
      'stn-kana-02-hira-vowels',
      'stn-kana-03-hira-ka',
      'stn-kana-04-hira-sa',
    ]);
    const p1First = firstExerciseOf('stn-kana-05-review-aks')!;
    await postStation(
      stationPost({
        action: 'grade',
        chapterSlug: CH,
        stationSlug: 'stn-kana-05-review-aks',
        exerciseId: p1First.exerciseId,
        attemptNo: 1,
        answer: { kind: 'option', optionId: p1First.correctOptionId },
      }),
    );
    await postStation(
      stationPost({
        action: 'complete',
        chapterSlug: CH,
        stationSlug: 'stn-kana-05-review-aks',
        score: 1,
        taskCompleted: true,
      }),
    );

    const qbStatus = await statusBody(await getPracticeStatus(get(QB_COOKIE)));
    const p1 = (qbStatus.practiceStations as { stationSlug: string; completed: boolean }[]).find(
      (s) => s.stationSlug === 'stn-kana-05-review-aks',
    )!;
    expect(p1.completed).toBe(false);

    // QB cannot complete the review station either (their own walk is empty → locked)
    const qbTry = await postStation(
      stationPost({ action: 'complete', chapterSlug: CH, stationSlug: 'stn-kana-05-review-aks' }, QB_COOKIE),
    );
    expect(qbTry.status).toBe(409);
  });
});
