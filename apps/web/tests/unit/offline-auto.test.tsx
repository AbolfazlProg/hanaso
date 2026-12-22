// @vitest-environment jsdom
/**
 * FINAL-UX CP-6 — the offline MODE laws (pure) + the AUTO engine's behavior.
 *
 *  - the mode normalizes strictly (auto | manual | off, default auto);
 *  - the prefs validation rejects anything else server-side;
 *  - the AUTO engine: prepares ONLY in auto+online+once-per-session, syncs in
 *    EVERY mode, and retires the pack after a fully successful sync (so the
 *    next auto check builds a fresh deck — new cards land automatically).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';

const prepareOfflinePack = vi.fn(async () => ({ ok: true, count: 8, assetsSkipped: 0, assetsFetched: 0 }));
const syncPendingReviews = vi.fn(async () => ({ sent: 1, failed: 0, remaining: 0, offline: false }));
const pendingReviews = vi.fn(async () => [
  { id: '11111111-1111-4111-8111-111111111111', endpoint: '/api/review/vocab', body: {}, rating: 'good', at: 1 },
]);
const deleteAllPacks = vi.fn(async () => undefined);

vi.mock('@/modules/offline/prepare', () => ({
  prepareOfflinePack: (...a: unknown[]) => prepareOfflinePack(...(a as [])),
}));
vi.mock('@/modules/offline/reviews', () => ({
  syncPendingReviews: (...a: unknown[]) => syncPendingReviews(...(a as [])),
  pendingReviews: (...a: unknown[]) => pendingReviews(...(a as [])),
  deleteAllPacks: (...a: unknown[]) => deleteAllPacks(...(a as [])),
}));

import { OfflineAutoEngine } from '@/components/offline/offline-auto';
import { normalizeOfflineMode, OFFLINE_MODE_KEY, OFFLINE_MODE_CHOICES } from '@/modules/offline/mode';
import { validatePrefsPatch } from '@/modules/dashboard/prefs';

describe('the offline mode — pure laws', () => {
  it('normalizes strictly with auto as the default', () => {
    expect(OFFLINE_MODE_CHOICES).toEqual(['auto', 'manual', 'off']);
    expect(normalizeOfflineMode('auto')).toBe('auto');
    expect(normalizeOfflineMode('manual')).toBe('manual');
    expect(normalizeOfflineMode('off')).toBe('off');
    expect(normalizeOfflineMode('sometimes')).toBe('auto');
    expect(normalizeOfflineMode(null)).toBe('auto');
    expect(normalizeOfflineMode(undefined)).toBe('auto');
  });

  it('the server-side validation rejects an illegal mode', () => {
    expect(validatePrefsPatch({ offlineMode: 'auto' })).toBeNull();
    expect(validatePrefsPatch({ offlineMode: 'manual' })).toBeNull();
    expect(validatePrefsPatch({ offlineMode: 'off' })).toBeNull();
    expect(validatePrefsPatch({ offlineMode: 'sometimes' as unknown as 'auto' })).toContain('offlineMode');
  });
});

describe('the AUTO engine', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    prepareOfflinePack.mockClear();
    syncPendingReviews.mockClear();
    pendingReviews.mockClear();
    deleteAllPacks.mockClear();
    syncPendingReviews.mockResolvedValue({ sent: 1, failed: 0, remaining: 0, offline: false });
  });
  afterEach(() => {
    cleanup();
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  it('AUTO + online: syncs the pending queue, then prepares the deck', async () => {
    window.localStorage.setItem(OFFLINE_MODE_KEY, 'auto');
    window.sessionStorage.removeItem('hanaso.offline.autoPrepared.v1');
    render(<OfflineAutoEngine />);
    await vi.waitFor(() => expect(prepareOfflinePack).toHaveBeenCalledTimes(1));
    expect(prepareOfflinePack).toHaveBeenCalledWith('all', 50);
    // the sync ran first (pending existed) and retired the consumed pack
    expect(syncPendingReviews).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => expect(deleteAllPacks).toHaveBeenCalled());
  });

  it('prepares ONLY once per browser session (no repeat downloads)', async () => {
    window.localStorage.setItem(OFFLINE_MODE_KEY, 'auto');
    window.sessionStorage.removeItem('hanaso.offline.autoPrepared.v1');
    const { unmount } = render(<OfflineAutoEngine />);
    await vi.waitFor(() => expect(prepareOfflinePack).toHaveBeenCalledTimes(1));
    unmount();
    render(<OfflineAutoEngine />);
    await new Promise((resolve) => setTimeout(resolve, 25));
    expect(prepareOfflinePack).toHaveBeenCalledTimes(1); // the session flag holds
  });

  it('MANUAL and OFF never download, but the sync half still runs', async () => {
    for (const mode of ['manual', 'off'] as const) {
      window.localStorage.setItem(OFFLINE_MODE_KEY, mode);
      prepareOfflinePack.mockClear();
      syncPendingReviews.mockClear();
      const { unmount } = render(<OfflineAutoEngine />);
      await vi.waitFor(() => expect(syncPendingReviews).toHaveBeenCalledTimes(1));
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(prepareOfflinePack).not.toHaveBeenCalled();
      unmount();
      cleanup();
    }
  });

  it('an offline device never prepares', async () => {
    window.localStorage.setItem(OFFLINE_MODE_KEY, 'auto');
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    pendingReviews.mockResolvedValue([]);
    render(<OfflineAutoEngine />);
    await new Promise((resolve) => setTimeout(resolve, 15));
    expect(prepareOfflinePack).not.toHaveBeenCalled();
  });
});
