/**
 * PHASE-3 CP-2 — the offline submit door.
 *
 * `offlineFetch` keeps the runner's fetch contract: a network failure on a
 * review POST queues the SAME operation (same clientReviewId) and answers a
 * synthetic 200; a reachable server's HTTP error is returned untouched;
 * pointer moves (`/api/review/all`) are never queued.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';

import { offlineFetch } from '@/modules/offline/fetch';

const { enqueueReview } = vi.hoisted(() => ({ enqueueReview: vi.fn() }));
vi.mock('@/modules/offline/reviews', () => ({ enqueueReview }));

const CLIENT_ID = '11111111-1111-4111-8111-111111111111';
const SCHEDULE = {
  state: 2,
  stability: 3,
  difficulty: 5,
  due: '2026-12-21T10:00:00.000Z',
  last_review: '2026-12-11T10:00:00.000Z',
  reps: 3,
  lapses: 0,
};

function vocabBody(rating = 'good') {
  return {
    reviews: [{ wordId: 'w1', facet: 'recognition', rating, clientReviewId: CLIENT_ID }],
  };
}

describe('offlineFetch — the review submit door', () => {
  afterEach(() => {
    enqueueReview.mockReset();
    vi.unstubAllGlobals();
  });

  it('queues the SAME operation on a network failure and answers a synthetic 200', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    const res = await offlineFetch(
      '/api/review/vocab',
      { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(vocabBody()) },
      { schedule: SCHEDULE, rating: 'good', label: 'watashi' },
    );
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean; data: { results: { dueAfter?: string }[] } };
    expect(json.ok).toBe(true);
    expect(json.data.results[0]?.dueAfter).toBeTruthy();
    expect(enqueueReview).toHaveBeenCalledTimes(1);
    const op = enqueueReview.mock.calls[0]?.[0] as { id: string; endpoint: string; rating: string } | undefined;
    expect(op?.id).toBe(CLIENT_ID); // the same idempotency key — replay can never double-apply
    expect(op?.endpoint).toBe('/api/review/vocab');
    expect(op?.rating).toBe('good');
  });

  it('never queues a pointer move (/api/review/all) — it passes through and rejects', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(
      offlineFetch('/api/review/all', { method: 'POST', body: JSON.stringify({ action: 'advance' }) }),
    ).rejects.toThrow();
    expect(enqueueReview).not.toHaveBeenCalled();
  });

  it('returns a reachable server HTTP error untouched (a 500 is not an offline success)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: false }), { status: 500 })));
    const res = await offlineFetch('/api/review/vocab', {
      method: 'POST',
      body: JSON.stringify(vocabBody()),
    });
    expect(res.status).toBe(500);
    expect(res.ok).toBe(false);
    expect(enqueueReview).not.toHaveBeenCalled();
  });

  it('passes non-review requests straight through', async () => {
    const plain = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', plain);
    const res = await offlineFetch('/api/settings/prefs', { method: 'POST', body: '{}' });
    expect(res.status).toBe(200);
    expect(plain).toHaveBeenCalledWith('/api/settings/prefs', expect.anything());
    expect(enqueueReview).not.toHaveBeenCalled();
  });

  it('answers an honest failure when the local queue refuses the review', async () => {
    enqueueReview.mockRejectedValueOnce(new Error('indexeddb-unavailable'));
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    const res = await offlineFetch('/api/review/vocab', {
      method: 'POST',
      body: JSON.stringify(vocabBody()),
    });
    expect(res.ok).toBe(false);
    const json = (await res.json()) as { ok: boolean };
    expect(json.ok).toBe(false);
  });
});
