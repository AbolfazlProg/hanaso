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
  memory: {
    packs: new Map<string, unknown>(),
    pending: new Map<string, unknown>(),
    lessons: new Map<string, unknown>(),
  },
}));

vi.mock('@/modules/offline/idb', () => {
  const store = (name: string): Map<string, unknown> =>
    name === 'packs' ? memory.packs : name === 'pending' ? memory.pending : memory.lessons;
  return {
    PACK_STORE: 'packs',
    PENDING_STORE: 'pending',
    LESSON_STORE: 'lessons',
    LEGACY_SCOPE: 'legacy',
    scopedKey: (learnerId: string, id: string) => `${learnerId}:${id}`,
    idbPut: vi.fn(async (name: string, value: { key?: string; filter?: string; id?: string }) => {
      const key = String(value.key ?? (name === 'packs' ? value.filter : value.id));
      store(name).set(key, value);
    }),
    idbGet: vi.fn(async (name: string, key: string) => store(name).get(key) ?? null),
    idbGetAll: vi.fn(async (name: string) => [...store(name).values()]),
    idbGetAllByScope: vi.fn(async (name: string, learnerId: string) =>
      [...store(name).values()].filter((v) => (v as { learnerId?: string }).learnerId === learnerId),
    ),
    idbDelete: vi.fn(async (name: string, key: string) => {
      store(name).delete(key);
    }),
    idbClear: vi.fn(async (name: string) => {
      store(name).clear();
    }),
    idbCount: vi.fn(async (name: string) => store(name).size),
    idbClose: vi.fn(async () => undefined),
  };
});

import {
  clearPending,
  enqueueReview,
  listPacks,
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
    await savePack('learner-1', pack);
    expect((await listPacks('learner-1')).map((p) => p.filter)).toEqual(['vocab']);
    /* The G3 law: another learner's scope never sees this pack. */
    expect(await listPacks('learner-2')).toEqual([]);
    await clearPending();
    expect(await pendingReviews()).toEqual([]);
  });

  /* -------------------------------------------- OFFLINE-FIRST CP-1 laws */

  it("the G3 law: another learner's pending ops are NEVER replayed under this session", async () => {
    await enqueueReview(op(ID_A), 'learner-1');
    await enqueueReview(op(ID_B), 'learner-2');
    const fetchMock = vi.fn().mockImplementation(() => Promise.resolve(okResponse()));
    vi.stubGlobal('fetch', fetchMock);
    /* learner-1's view: ONLY their own op is eligible. */
    const mine = await pendingReviews('learner-1');
    expect(mine.map((p) => p.id)).toEqual([ID_A]);
    /* The legacy-scope session (no mirror): no eligible ops → nothing sent,
     * nothing lost — the two ops stay queued for their own learners. */
    const result = await syncPendingReviews();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(result).toEqual({ sent: 0, failed: 0, remaining: 0, offline: false });
    expect((await pendingReviews('learner-1')).map((p) => p.id)).toEqual([ID_A]);
    expect((await pendingReviews('learner-2')).map((p) => p.id)).toEqual([ID_B]);
  });

  it("a legacy (pre-v2) op keeps today's law: replayed under the current session, deleted on ok", async () => {
    await enqueueReview(op(ID_A), 'legacy');
    const fetchMock = vi.fn().mockImplementation(() => Promise.resolve(okResponse()));
    vi.stubGlobal('fetch', fetchMock);
    const mine = await pendingReviews('learner-1');
    expect(mine.map((p) => p.id)).toEqual([ID_A]); // legacy rides along
    const result = await syncPendingReviews(); // 'legacy' scope replays legacy ops
    expect(result.sent).toBe(1);
    expect(await pendingReviews('learner-1')).toEqual([]);
  });

  it("the replay order is CHRONOLOGICAL (the per-item ordering law's foundation)", async () => {
    const late = op(ID_A);
    late.at = Date.now() + 5000;
    await enqueueReview(late, 'learner-1');
    const early = op(ID_B);
    early.at = Date.now() - 5000;
    await enqueueReview(early, 'learner-1');
    const ops = await pendingReviews('learner-1');
    expect(ops.map((p) => p.id)).toEqual([ID_B, ID_A]);
  });
});
