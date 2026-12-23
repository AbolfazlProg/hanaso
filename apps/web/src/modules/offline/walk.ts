/**
 * HANASO — the offline station-walk queue (OFFLINE-FIRST CP-3, 2026-12-23).
 *
 * The queue-aware door for `/api/curriculum/station` POSTs (the SAME
 * endpoint, the SAME bodies — replayed verbatim at sync):
 *  - `enter` / `progress`: offline → queued (the walk POSITION survives;
 *    the server's resume anchor updates at sync — idempotent upserts);
 *  - `complete`: offline → queued ONLY for stations with NO exercise
 *    blocks. The server's integrity law (TASK-HANASO-29 M1) requires
 *    server-graded answers for exercise stations — the answer key never
 *    crosses to the client (SKL-013), so an offline completion of an
 *    exercise station would be REFUSED at replay (409 no_graded_answers).
 *    The honest door returns the failure to the runner (its offline panel
 *    says «برای ثبت پایان این درس، اینترنت لازم است»); a teaching-only
 *    station (no exercises) queues + answers a synthetic 200 — the
 *    completion screen renders and the event carries a unique
 *    clientEventId (the replay is idempotent server-side: `already: true`).
 *  - `grade` / `grade-block` / `hint` / `writing-practice`: NEVER queued —
 *    the answer key and the graded verdict are server truth (an offline
 *    exercise fails honestly, never a fabricated verdict).
 *
 * Every queued op is stamped with the learnerKey (the account-isolation
 * law) and ordered by `at` in the shared pending queue.
 */
import { enqueueReview } from './reviews';
import { resolveLearnerKey } from './account';
import type { PendingReviewOp } from './types';

export const STATION_ENDPOINT = '/api/curriculum/station';

function uuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
}

export interface StationActionContext {
  action: 'enter' | 'progress' | 'complete' | 'grade' | 'grade-block' | 'hint' | 'writing-practice';
  chapterSlug: string;
  stationSlug: string;
  /** True when the station carries exercise blocks (the completion integrity law). */
  stationHasExercises: boolean;
}

function syntheticCompletionResponse(stationSlug: string): Response {
  return new Response(
    JSON.stringify({
      ok: true,
      data: {
        stationSlug,
        state: { stationSlug, status: 'completed', bestScore: null, attemptCount: 0, currentBlock: null },
        already: false,
        enrolledCount: 0,
        /* the honest marker: the completion is LOCAL until the sync lands */
        offlineQueued: true,
      },
    }),
    { status: 200, headers: { 'content-type': 'application/json' } },
  );
}

/**
 * The station POST door. Online → the real Response (untouched, including
 * every HTTP error). Offline (network failure) → queue per the law above.
 */
export async function stationActionFetch(init: RequestInit, context: StationActionContext): Promise<Response> {
  const queueable = context.action === 'enter' || context.action === 'progress' || context.action === 'complete';
  if (!queueable) {
    /* The graded/analytic actions never queue — the server's verdict is the
     * truth; the callers degrade honestly on a network failure. */
    return fetch(STATION_ENDPOINT, init);
  }

  try {
    return await fetch(STATION_ENDPOINT, init);
  } catch {
    /* Network unreachable — the offline law. */
    if (context.action === 'complete' && context.stationHasExercises) {
      /* The server would refuse this at replay (no server-graded answers):
       * fail honestly NOW — the runner's offline completion panel. */
      throw new TypeError('offline-completion-needs-server');
    }
    let body: unknown = null;
    try {
      body = init.body ? JSON.parse(String(init.body)) : null;
    } catch {
      body = null;
    }
    /* The unique id: the walk actions carry no clientEventId — the queue's
     * key IS the uuid minted here (a retry overwrites nothing; each walk
     * action is one op). The replay is idempotent server-side. */
    const op: PendingReviewOp = {
      id: uuid(),
      endpoint: STATION_ENDPOINT,
      body,
      rating: 'good', // unused for walk ops — the type's required field
      at: Date.now(),
      learnerKey: resolveLearnerKey(),
    };
    try {
      await enqueueReview(op);
    } catch {
      /* Storage refused — the action could not be kept: honest failure. */
      throw new TypeError('offline/queue-failed');
    }
    if (context.action === 'complete') {
      return syntheticCompletionResponse(context.stationSlug);
    }
    /* enter/progress resolve quietly (fire-and-forget position sync). */
    return new Response(JSON.stringify({ ok: true, data: { queued: true } }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }
}
