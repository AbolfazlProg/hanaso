/**
 * HANASO — the offline-aware submit (Phase-3 CP-2; CP3 station events).
 *
 * `offlineFetch` keeps the runners' exact `fetch` contract (same init, a real
 * `Response` back) and adds ONE behaviour: when the network is unreachable
 * the queueable POST is stored locally with the SAME idempotency key and a
 * synthetic 200 is returned so the flow continues normally.
 *  - the operation is NOT lost (IndexedDB survives a restart; the service
 *    worker replays the queue on Background Sync even with pages closed);
 *  - no rating is applied to any local FSRS store (no parallel engine);
 *  - the local due line is a ts-fsrs PREVIEW of the item's own card state;
 *  - an HTTP error from a reachable server is returned untouched — a 500 is
 *    never dressed up as a successful offline operation.
 * Queueable (idempotent/analytics — replay converges server-side):
 *  - same-origin `/api/review/*` rating POSTs (clientReviewId dedupe);
 *  - `/api/curriculum/station` `enter` / `progress` / `writing-practice`
 *    (CP3: idempotent upserts + a deduped analytics event). NOT graded:
 *    `grade` / `grade-block` / `complete` need the SERVER's verdict/gate now
 *    — the honest offline UI keeps the ask open instead of faking it.
 * Every other request (pointer moves, auth, settings) passes straight through.
 */
import { localDueAfter } from './local-fsrs';
import { enqueueReview } from './reviews';
import type { FsrsCardState, PendingRating } from './types';

const REVIEW_POST = /^\/api\/review(?:\/(?!all$)[a-z-]+)?$/;

/** CP3 — the station actions that are safe to replay verbatim. */
const STATION_QUEUEABLE_ACTIONS = new Set(['enter', 'progress', 'writing-practice']);

export interface OfflineFetchContext {
  /** The item's own FSRS card state — the local preview source. */
  schedule?: FsrsCardState | null;
  rating?: PendingRating;
  label?: string;
}

function uuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
}

function readField(body: unknown, field: string): string | null {
  if (!body || typeof body !== 'object') return null;
  const record = body as Record<string, unknown>;
  if (typeof record[field] === 'string') return record[field];
  const reviews = record.reviews;
  if (Array.isArray(reviews) && reviews[0] && typeof reviews[0] === 'object') {
    const value = (reviews[0] as Record<string, unknown>)[field];
    if (typeof value === 'string') return value;
  }
  return null;
}

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function syntheticPayload(endpoint: string, dueAfter: string | null): unknown {
  if (/\/(vocab|kana)$/.test(endpoint)) {
    return { ok: true, data: { results: [{ dueAfter }], applied: 1 } };
  }
  if (endpoint === '/api/curriculum/station') {
    /* the station flow only needs `ok` — enter/progress/writing-practice
     * have nothing flow-critical to read from the answer */
    return { ok: true, data: { offlineQueued: true } };
  }
  return { ok: true, data: { dueAfter } };
}

/**
 * `fetch` for the review submit endpoints — queueing when offline.
 * Non-review requests (pointer moves, auth, settings) pass straight through.
 */
export async function offlineFetch(
  input: string,
  init?: RequestInit,
  context: OfflineFetchContext = {},
): Promise<Response> {
  const method = (init?.method ?? 'GET').toUpperCase();
  const pathname = (() => {
    try {
      return new URL(input, 'http://hanaso.local').pathname;
    } catch {
      return input;
    }
  })();
  let queueable = method === 'POST' && REVIEW_POST.test(pathname);
  /* CP3 — the idempotent station events join the queue; graded actions and
   * `complete` stay pass-through (the server's verdict/gate cannot be faked). */
  if (!queueable && method === 'POST' && pathname === '/api/curriculum/station') {
    try {
      const body: unknown = init?.body ? JSON.parse(String(init.body)) : null;
      const action = (body as { action?: unknown } | null)?.action;
      queueable = typeof action === 'string' && STATION_QUEUEABLE_ACTIONS.has(action);
    } catch {
      queueable = false;
    }
  }
  if (!queueable || typeof fetch !== 'function') {
    return fetch(input, init);
  }
  try {
    return await fetch(input, init);
  } catch {
    /* Network unreachable — queue the SAME operation (same idempotency key). */
    let body: unknown = null;
    try {
      body = init?.body ? JSON.parse(String(init.body)) : null;
    } catch {
      body = null;
    }
    const id = readField(body, 'clientReviewId') ?? readField(body, 'clientEventId') ?? uuid();
    const rating: PendingRating = context.rating ?? (readField(body, 'rating') as PendingRating | null) ?? 'good';
    const dueAfter = context.schedule ? localDueAfter(context.schedule, rating) : null;
    try {
      await enqueueReview({ id, endpoint: pathname, body, rating, at: Date.now(), itemLabel: context.label });
    } catch {
      /* Storage refused — the review could not be kept: honest failure. */
      return jsonResponse({ ok: false, error: { code: 'offline/queue-failed' } }, 500);
    }
    return jsonResponse(syntheticPayload(pathname, dueAfter), 200);
  }
}
