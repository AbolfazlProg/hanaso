/**
 * FINAL-UX CP-6 — the prepare door's honest failure classification.
 *
 * The AUTO engine and the manual button share ONE door. Its contract:
 *  - a network failure (fetch rejected / 5xx) → reason 'network';
 *  - a storage quota refusal → reason 'quota' (the learner is told to free
 *    space — never a silent half-save);
 *  - a successful prepare saves the pack and reports the real count.
 */
import { describe, expect, it, vi } from 'vitest';

const savePack = vi.fn(async () => undefined);
vi.mock('@/modules/offline/reviews', () => ({ savePack: (...a: unknown[]) => savePack(...(a as [])) }));

import { prepareOfflinePack } from '@/modules/offline/prepare';
import type { OfflineReviewPack } from '@/modules/offline/types';

const PACK: OfflineReviewPack = {
  filter: 'all',
  entries: [{ kind: 'vocab', refKey: 'vocab\u0000voc-watashi' }],
  primaryOrder: [],
  primaryTotal: 0,
  absoluteIndices: [],
  preparedAt: new Date().toISOString(),
  expiresAt: new Date().toISOString(),
};

function okResponse() {
  return new Response(JSON.stringify({ ok: true, data: { ...PACK, count: 1 } }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
}

describe('prepareOfflinePack — the failure classification', () => {
  it('classifies a rejected fetch as network', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    const outcome = await prepareOfflinePack('all', 50);
    expect(outcome).toMatchObject({ ok: false, reason: 'network' });
    expect(savePack).not.toHaveBeenCalled();
  });

  it('classifies a storage quota refusal as quota (never silent)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okResponse()));
    savePack.mockRejectedValueOnce(Object.assign(new Error('quota exceeded'), { name: 'QuotaExceededError' }));
    const outcome = await prepareOfflinePack('all', 50);
    expect(outcome).toMatchObject({ ok: false, reason: 'quota' });
  });

  it('a successful prepare saves the pack and reports the real count', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okResponse()));
    savePack.mockClear();
    savePack.mockResolvedValue(undefined);
    const outcome = await prepareOfflinePack('all', 50);
    expect(outcome.ok).toBe(true);
    expect(savePack).toHaveBeenCalledTimes(1);
    expect(outcome.count).toBe(1);
  });

  it('an EMPTY deck is not a pack: nothing is saved (nothing due right now)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: true, data: { ...PACK, entries: [], count: 0 } }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
      ),
    );
    savePack.mockClear();
    const outcome = await prepareOfflinePack('all', 50);
    expect(outcome).toMatchObject({ ok: true, count: 0 });
    expect(savePack).not.toHaveBeenCalled(); // never claim an empty prepared deck
  });
});
