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
const prepareLessons = vi.fn(async () => ({
  ok: true,
  lessons: [
    {
      href: '/learn/ch/journey/st',
      chapterSlug: 'ch',
      stationSlug: 'st',
      titleFa: 'درس',
      role: 'frontier',
      estMinutes: 10,
      release: 'r',
      learnerKey: 'local:anonymous',
      preparedAt: new Date().toISOString(),
      htmlBytes: 1000,
      assetCount: 2,
    },
  ],
  assetsFetched: 2,
  assetsSkipped: 0,
}));

/* The engine rides the app-router's pathname (route-change re-runs) — the
 * plain-render test provides the router seam. */
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

vi.mock('@/modules/offline/prepare', () => ({
  prepareOfflinePack: (...a: unknown[]) => prepareOfflinePack(...(a as [])),
}));
vi.mock('@/modules/offline/lessons', () => ({
  prepareLessons: (...a: unknown[]) => prepareLessons(...(a as [])),
}));
vi.mock('@/modules/offline/reviews', () => ({
  syncPendingReviews: (...a: unknown[]) => syncPendingReviews(...(a as [])),
  pendingReviews: (...a: unknown[]) => pendingReviews(...(a as [])),
  deleteAllPacks: (...a: unknown[]) => deleteAllPacks(...(a as [])),
}));

import { OfflineAutoEngine } from '@/components/offline/offline-auto';
import {
  normalizeOfflineMode,
  OFFLINE_MANUAL_SYNC_KEY,
  OFFLINE_MODE_KEY,
  OFFLINE_MODE_CHOICES,
  readOfflineManualSync,
  writeOfflineManualSync,
} from '@/modules/offline/mode';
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

  it('OFFLINE-FIRST CP-2: the manual-sync opt-in defaults OFF and round-trips', () => {
    expect(readOfflineManualSync()).toBe(false);
    window.localStorage.setItem(OFFLINE_MANUAL_SYNC_KEY, '1');
    expect(readOfflineManualSync()).toBe(true);
    writeOfflineManualSync(false);
    expect(readOfflineManualSync()).toBe(false);
    writeOfflineManualSync(true);
    expect(readOfflineManualSync()).toBe(true);
    expect(validatePrefsPatch({ offlineManualSync: true })).toBeNull();
    expect(validatePrefsPatch({ offlineManualSync: 'yes' as unknown as boolean })).toContain('offlineManualSync');
  });
});

describe('the AUTO engine', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    /* The shared account-marker check: a rejecting fetch (offline) keeps the
     * test deterministic — the engine proceeds with the local identity. */
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    prepareOfflinePack.mockClear();
    syncPendingReviews.mockClear();
    pendingReviews.mockClear();
    deleteAllPacks.mockClear();
    prepareLessons.mockClear();
    syncPendingReviews.mockResolvedValue({ sent: 1, failed: 0, remaining: 0, offline: false });
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  it('AUTO + online: syncs the pending queue, then prepares the deck AND the lessons', async () => {
    window.localStorage.setItem(OFFLINE_MODE_KEY, 'auto');
    window.sessionStorage.removeItem('hanaso.offline.autoPrepared.v1');
    render(<OfflineAutoEngine />);
    await vi.waitFor(() => expect(prepareOfflinePack).toHaveBeenCalledTimes(1));
    expect(prepareOfflinePack).toHaveBeenCalledWith('all', 50);
    // OFFLINE-FIRST CP-1 — the lesson half prepares under the same law
    await vi.waitFor(() => expect(prepareLessons).toHaveBeenCalledTimes(1));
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
      prepareLessons.mockClear();
      syncPendingReviews.mockClear();
      const { unmount } = render(<OfflineAutoEngine />);
      await vi.waitFor(() => expect(syncPendingReviews).toHaveBeenCalledTimes(1));
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(prepareOfflinePack).not.toHaveBeenCalled();
      expect(prepareLessons).not.toHaveBeenCalled();
      unmount();
      cleanup();
    }
  });

  it('OFFLINE-FIRST CP-2: the manual-sync opt-in stops ONLY the automatic send (events stay queued)', async () => {
    window.localStorage.setItem(OFFLINE_MODE_KEY, 'auto');
    window.localStorage.setItem(OFFLINE_MANUAL_SYNC_KEY, '1');
    window.sessionStorage.removeItem('hanaso.offline.autoPrepared.v1');
    render(<OfflineAutoEngine />);
    await vi.waitFor(() => expect(prepareOfflinePack).toHaveBeenCalledTimes(1));
    await new Promise((resolve) => setTimeout(resolve, 15));
    /* the sync NEVER fired automatically — the learner's button sends; no
     * pack retirement either (nothing was consumed) */
    expect(syncPendingReviews).not.toHaveBeenCalled();
    expect(deleteAllPacks).not.toHaveBeenCalled();
  });

  it('an offline device never prepares', async () => {
    window.localStorage.setItem(OFFLINE_MODE_KEY, 'auto');
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    pendingReviews.mockResolvedValue([]);
    render(<OfflineAutoEngine />);
    await new Promise((resolve) => setTimeout(resolve, 15));
    expect(prepareOfflinePack).not.toHaveBeenCalled();
    expect(prepareLessons).not.toHaveBeenCalled();
  });
});
