/**
 * HANASO — the offline-aware review submit (Phase-3 CP-2).
 *
 * `offlineFetch` keeps the runners' exact `fetch` contract (same init, a real
 * `Response` back) and adds ONE behaviour: when the network is unreachable
 * the review POST is queued locally with the SAME clientReviewId and a
 * synthetic 200 is returned so the card advances normally.
 *  - the review is NOT lost (IndexedDB survives a restart);
 *  - no rating is applied to any local FSRS store (no parallel engine);
 *  - the local due line is a ts-fsrs PREVIEW of the item's own card state;
 *  - an HTTP error from a reachable server is returned untouched — a 500 is
 *    never dressed up as a successful offline review.
 * Only same-origin `/api/review/*` POSTs are queued; every other request
 * (pointer moves, auth, settings) passes straight through.
 */
import { localDueAfter } from './local-fsrs';
import { enqueueReview } from './reviews';
import { resolveLearnerKey } from './account';
import type { FsrsCardState, PendingRating } from './types';

const REVIEW_POST = /^\/api\/review(?:\/(?!all$)[a-z-]+)?$/;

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
  const queueable = method === 'POST' && REVIEW_POST.test(pathname);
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
    const id = readField(body, 'clientReviewId') ?? uuid();
    const rating: PendingRating = context.rating ?? (readField(body, 'rating') as PendingRating | null) ?? 'good';
    const dueAfter = context.schedule ? localDueAfter(context.schedule, rating) : null;
    try {
      await enqueueReview({
        id,
        endpoint: pathname,
        body,
        rating,
        at: Date.now(),
        itemLabel: context.label,
        learnerKey: resolveLearnerKey(),
      });
    } catch {
      /* Storage refused — the review could not be kept: honest failure. */
      return jsonResponse({ ok: false, error: { code: 'offline/queue-failed' } }, 500);
    }
    return jsonResponse(syntheticPayload(pathname, dueAfter), 200);
  }
}
