/**
 * PHASE-3 CP-2 — the offline queue + sync.
 *
 * Laws under test:
 *  - the SAME clientReviewId is replayed (the server's idempotency key);
 *  - an op is deleted ONLY after a 2xx + ok (applied or duplicate);
 *  - a failed send keeps the op (no local data loss);
 *  - offline: nothing is sent, everything stays queued;
 *  - a retried enqueue of the same id never duplicates the pending row.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({
  memory: { packs: new Map<string, unknown>(), pending: new Map<string, unknown>() },
}));

vi.mock('@/modules/offline/idb', () => ({
  PACK_STORE: 'packs',
  PENDING_STORE: 'pending',
  LESSON_STORE: 'lessons',
  LEGACY_LEARNER_KEY: '__legacy__',
  idbPut: vi.fn(async (store: string, value: { key?: string; id?: string }) => {
    const key = String(store === 'packs' ? value.key : value.id);
    (store === 'packs' ? memory.packs : memory.pending).set(key, value);
  }),
  idbGet: vi.fn(
    async (store: string, key: string) => (store === 'packs' ? memory.packs : memory.pending).get(key) ?? null,
  ),
  idbGetAll: vi.fn(async (store: string) => [...(store === 'packs' ? memory.packs : memory.pending).values()]),
  idbDelete: vi.fn(async (store: string, key: string) => {
    (store === 'packs' ? memory.packs : memory.pending).delete(key);
  }),
  idbClear: vi.fn(async (store: string) => {
    (store === 'packs' ? memory.packs : memory.pending).clear();
  }),
  idbCount: vi.fn(async (store: string) => (store === 'packs' ? memory.packs : memory.pending).size),
  idbClose: vi.fn(async () => undefined),
}));

import {
  clearPending,
  enqueueReview,
  listConflictedOps,
  listPacks,
  listStrangerOps,
  pendingReviews,
  savePack,
  syncPendingReviews,
} from '@/modules/offline/reviews';
import type { OfflineReviewPack, PendingReviewOp } from '@/modules/offline/types';

const ID_A = '11111111-1111-4111-8111-111111111111';
const ID_B = '22222222-2222-4222-8222-222222222222';

function op(id: string, rating: PendingReviewOp['rating'] = 'good'): PendingReviewOp {
  return {
    id,
    endpoint: '/api/review/vocab',
    body: { reviews: [{ wordId: 'w1', facet: 'recognition', rating, clientReviewId: id }] },
    rating,
    at: Date.now(),
  };
}

function okResponse() {
  return new Response(JSON.stringify({ ok: true, data: { results: [{ dueAfter: '2026-12-22T10:00:00.000Z' }] } }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
}

describe('offline queue + sync', () => {
  beforeEach(() => {
    memory.packs.clear();
    memory.pending.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  it('replays every pending op with the SAME clientReviewId and deletes it after ok', async () => {
    await enqueueReview(op(ID_A));
    await enqueueReview(op(ID_B, 'again'));
    const fetchMock = vi.fn().mockImplementation(() => Promise.resolve(okResponse()));
    vi.stubGlobal('fetch', fetchMock);

    const result = await syncPendingReviews();

    expect(result).toEqual({ sent: 2, failed: 0, remaining: 0, offline: false });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const bodies = fetchMock.mock.calls.map(
      (call) => JSON.parse(String((call[1] as RequestInit).body)) as { reviews: { clientReviewId: string }[] },
    );
    expect(bodies.map((b) => b.reviews[0]?.clientReviewId).sort()).toEqual([ID_A, ID_B].sort());
    expect(await pendingReviews()).toEqual([]);
  });

  it('keeps every op when the send fails (no local data loss)', async () => {
    await enqueueReview(op(ID_A));
    await enqueueReview(op(ID_B));
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    const result = await syncPendingReviews();
    expect(result.failed).toBe(2);
    expect(result.remaining).toBe(2);
    expect((await pendingReviews()).map((p) => p.id).sort()).toEqual([ID_A, ID_B].sort());
  });

  it('keeps an op the server refused with a non-2xx', async () => {
    await enqueueReview(op(ID_A));
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: false }), { status: 500 })));
    const result = await syncPendingReviews();
    expect(result.sent).toBe(0);
    expect(result.remaining).toBe(1);
    expect(await pendingReviews()).toHaveLength(1);
  });

  it('sends nothing while offline and reports it honestly', async () => {
    await enqueueReview(op(ID_A));
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const result = await syncPendingReviews();
    expect(result).toEqual({ sent: 0, failed: 1, remaining: 1, offline: true });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await pendingReviews()).toHaveLength(1);
  });

  it('a retried enqueue of the same id never duplicates the pending row', async () => {
    await enqueueReview(op(ID_A));
    await enqueueReview(op(ID_A, 'easy'));
    expect(await pendingReviews()).toHaveLength(1);
    expect((await pendingReviews())[0]?.rating).toBe('easy');
  });

  it('stores and lists a prepared pack per filter', async () => {
    const pack: OfflineReviewPack = {
      filter: 'vocab',
      entries: [],
      primaryOrder: [],
      primaryTotal: 0,
      absoluteIndices: [],
      preparedAt: '2026-12-21T09:00:00.000Z',
      expiresAt: '2026-12-28T09:00:00.000Z',
    };
    await savePack(pack);
    expect((await listPacks()).map((p) => p.filter)).toEqual(['vocab']);
    await clearPending();
    expect(await pendingReviews()).toEqual([]);
  });

  it('OFFLINE-FIRST CP-3: a DEFINITIVE server refusal (409) is kept + flagged + never retried silently', async () => {
    await enqueueReview(op(ID_A));
    await enqueueReview(op(ID_B, 'easy'));
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ ok: false, error: { code: 'station/no_graded_answers', message: 'پیام سرور' } }),
          {
            status: 409,
          },
        ),
      )
      .mockImplementationOnce(() => Promise.resolve(okResponse()));
    vi.stubGlobal('fetch', fetchMock);

    const result = await syncPendingReviews();
    /* the refused op is NOT sent (kept, flagged) and the OTHER op sent fine */
    expect(result.sent).toBe(1);
    expect(result.failed).toBe(1);
    const raw = memory.pending as Map<string, unknown>;
    const refused = [...raw.values()].find((row) => (row as { conflicted?: boolean }).conflicted === true) as {
      conflicted?: boolean;
      conflictMessage?: string;
    };
    expect(refused).toBeTruthy();
    expect(refused.conflictMessage).toBe('پیام سرور');
    /* the conflicted op is terminal: the next sync never replays it */
    vi.stubGlobal('fetch', vi.fn());
    await syncPendingReviews();
    const fetchAfter = vi.mocked(fetch);
    expect(fetchAfter).not.toHaveBeenCalled();
    expect((await listConflictedOps()).length).toBe(1);
  });

  it("another account's ops never auto-replay (the isolation law)", async () => {
    /* An op stamped with a DIFFERENT account's key stays queued — the
     * current identity's sync never touches it. */
    const stranger: PendingReviewOp = { ...op(ID_B), learnerKey: 'user:someone-else' };
    (memory.pending as Map<string, unknown>).set(stranger.id, stranger);
    await enqueueReview(op(ID_A));
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(() => Promise.resolve(okResponse())),
    );
    const result = await syncPendingReviews();
    expect(result.sent).toBe(1); // ONLY the current learner's op
    expect((await listStrangerOps()).map((o) => o.id)).toEqual([ID_B]);
  });
});
