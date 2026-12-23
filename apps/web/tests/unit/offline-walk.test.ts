// @vitest-environment jsdom
/**
 * OFFLINE-FIRST CP-3 — the offline station-walk queue laws.
 *
 *  - `enter`/`progress`: a network failure QUEUES the verbatim op (the walk
 *    position reaches the server at sync) and resolves quietly;
 *  - `complete` on a TEACHING-ONLY station: queued + a synthetic 200 whose
 *    `offlineQueued: true` marker tells the runner the truth;
 *  - `complete` on an EXERCISE station: NEVER queued (the server's integrity
 *    law needs server-graded answers — the answer key never crosses) — the
 *    door throws the honest offline failure;
 *  - `grade`/`grade-block`: never queued (the server's verdict is the truth).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({ memory: { pending: new Map<string, unknown>() } }));

vi.mock('@/modules/offline/idb', () => {
  const stores = memory as unknown as Record<string, Map<string, unknown>>;
  return {
    PACK_STORE: 'packs',
    PENDING_STORE: 'pending',
    LESSON_STORE: 'lessons',
    LEGACY_LEARNER_KEY: '__legacy__',
    idbPut: vi.fn(async (store: string, value: { id?: string; key?: string; href?: string }) => {
      stores[store]!.set(String(value.id ?? value.key ?? value.href), value);
    }),
    idbGet: vi.fn(async (store: string, key: string) => stores[store]!.get(key) ?? null),
    idbGetAll: vi.fn(async (store: string) => [...stores[store]!.values()]),
    idbDelete: vi.fn(async (store: string, key: string) => {
      stores[store]!.delete(key);
    }),
    idbClear: vi.fn(async (store: string) => {
      stores[store]!.clear();
    }),
    idbCount: vi.fn(async (store: string) => stores[store]!.size),
    idbClose: vi.fn(async () => undefined),
  };
});

import { stationActionFetch } from '@/modules/offline/walk';

function init(body: object): RequestInit {
  return { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) };
}

const BASE = { chapterSlug: 'ch', stationSlug: 'st' };

describe('stationActionFetch — the walk queue door', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem('hanaso.learnerId.v1', '11111111-1111-4111-8111-111111111111');
    memory.pending.clear();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('online: the real Response passes through untouched (errors included)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ ok: false }), { status: 409 })),
    );
    const res = await stationActionFetch(init({ action: 'complete', ...BASE }), {
      action: 'complete',
      ...BASE,
      stationHasExercises: false,
    });
    expect(res.status).toBe(409);
    expect(memory.pending.size).toBe(0);
  });

  it('offline enter/progress: the verbatim op is queued and the call resolves quietly', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    const res = await stationActionFetch(init({ action: 'progress', ...BASE, currentBlockId: 'b2', stepIndex: 3 }), {
      action: 'progress',
      ...BASE,
      stationHasExercises: true,
    });
    expect(res.ok).toBe(true);
    expect(memory.pending.size).toBe(1);
    const op = [...memory.pending.values()][0] as {
      endpoint: string;
      body: { action: string; currentBlockId: string };
      learnerKey: string;
    };
    expect(op.endpoint).toBe('/api/curriculum/station');
    expect(op.body.action).toBe('progress');
    expect(op.body.currentBlockId).toBe('b2');
    expect(op.learnerKey).toMatch(/^local:/);
  });

  it('offline complete on a TEACHING-ONLY station: queued + a synthetic 200 marked offlineQueued', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    const res = await stationActionFetch(init({ action: 'complete', ...BASE, score: null, taskCompleted: true }), {
      action: 'complete',
      ...BASE,
      stationHasExercises: false,
    });
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean; data: { offlineQueued: boolean; already: boolean } };
    expect(json.ok).toBe(true);
    expect(json.data.offlineQueued).toBe(true);
    expect(json.data.already).toBe(false);
    expect(memory.pending.size).toBe(1);
  });

  it('offline complete on an EXERCISE station: NEVER queued — the honest failure throws', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    await expect(
      stationActionFetch(init({ action: 'complete', ...BASE, score: 0.5 }), {
        action: 'complete',
        ...BASE,
        stationHasExercises: true,
      }),
    ).rejects.toThrow('offline-completion-needs-server');
    expect(memory.pending.size).toBe(0);
  });

  it('grade/grade-block: never queued — the network failure surfaces to the caller', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    await expect(
      stationActionFetch(init({ action: 'grade', ...BASE, exerciseId: 'e1', answer: {} }), {
        action: 'grade',
        ...BASE,
        stationHasExercises: false,
      }),
    ).rejects.toThrow();
    expect(memory.pending.size).toBe(0);
  });
});
