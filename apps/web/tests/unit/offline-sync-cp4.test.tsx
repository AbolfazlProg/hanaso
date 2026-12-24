// @vitest-environment jsdom
/**
 * CP4 (SYNC RELIABILITY, 2026-12-24):
 *
 *  1. syncStateOf — the 5 honest states, derived (an op is NEVER "synced"
 *     before the server confirmed it: 2xx + ok deletes it, nothing else);
 *  2. the auto engine retries a half-failed replay with exponential
 *     backoff while the page stays open and online (no forced reload);
 *  3. the offline deck's position persists into the pack record and a
 *     refresh resumes the SAME card (the old behavior restarted at 0);
 *  4. the AllReviewRunner reports position moves only in offline mode.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, waitFor } from '@testing-library/react';

import { syncStateOf, type SyncStatus } from '@/modules/offline/types';

const syncPendingReviews = vi.fn();
const pendingReviews = vi.fn();
const deleteAllPacks = vi.fn(async () => undefined);
const prepareOfflinePack = vi.fn(async () => ({ ok: true, count: 0, assetsSkipped: 0, assetsFetched: 0 }));

vi.mock('@/modules/offline/reviews', () => ({
  syncPendingReviews: (...a: unknown[]) => syncPendingReviews(...(a as [])),
  pendingReviews: (...a: unknown[]) => pendingReviews(...(a as [])),
  deleteAllPacks: (...a: unknown[]) => deleteAllPacks(...(a as [])),
  refreshPendingCount: vi.fn(async () => 0),
  getSyncStatus: () => ({ pending: 0, syncing: false, lastError: null, lastSyncAt: null }),
  subscribeSyncStatus: () => () => undefined,
  savePack: vi.fn(async () => undefined),
}));

vi.mock('@/modules/offline/prepare', () => ({
  prepareOfflinePack: (...a: unknown[]) => prepareOfflinePack(...(a as [])),
}));

import { OfflineAutoEngine } from '@/components/offline/offline-auto';

const pendingOp = { id: 'op-1', endpoint: '/api/review/vocab', body: {}, rating: 'good', at: 1 };

describe('syncStateOf — the 5 honest sync states', () => {
  const mk = (patch: Partial<SyncStatus>): SyncStatus => ({
    pending: 0,
    syncing: false,
    lastError: null,
    lastSyncAt: null,
    ...patch,
  });

  it('idle — nothing queued, nothing ever flushed', () => {
    expect(syncStateOf(mk({}))).toBe('idle');
  });

  it('pending — ops queued, waiting for connectivity / the next attempt', () => {
    expect(syncStateOf(mk({ pending: 3 }))).toBe('pending');
  });

  it('syncing — a replay is in flight (even with failures on record)', () => {
    expect(syncStateOf(mk({ syncing: true, pending: 3, lastError: 'sync-failed' }))).toBe('syncing');
  });

  it('failed — ops REMAIN queued after a failed replay (backoff owns them)', () => {
    expect(syncStateOf(mk({ pending: 2, lastError: 'sync-failed' }))).toBe('failed');
  });

  it('synced — everything flushed and the server confirmed it all', () => {
    expect(syncStateOf(mk({ lastSyncAt: Date.now() }))).toBe('synced');
  });
});

describe('the AUTO engine — CP4 backoff retry law', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    window.localStorage.clear();
    window.sessionStorage.clear();
    syncPendingReviews.mockReset();
    pendingReviews.mockReset();
    prepareOfflinePack.mockClear();
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('a half-failed replay retries on the backoff ladder while online', async () => {
    pendingReviews.mockResolvedValue([pendingOp]);
    /* first attempt: one send fails, ops remain; second attempt: clean */
    syncPendingReviews
      .mockResolvedValueOnce({ sent: 0, failed: 1, remaining: 1, offline: false })
      .mockResolvedValueOnce({ sent: 1, failed: 0, remaining: 0, offline: false });
    render(<OfflineAutoEngine />);
    await vi.waitFor(() => expect(syncPendingReviews).toHaveBeenCalledTimes(1));
    /* the backoff timer (15s first rung) re-fires the pass — no manual retry */
    await vi.advanceTimersByTimeAsync(16_000);
    await vi.waitFor(() => expect(syncPendingReviews).toHaveBeenCalledTimes(2));
    /* a CLEAN sync retires the pack and stops the ladder */
    await vi.waitFor(() => expect(deleteAllPacks).toHaveBeenCalled());
    const calls = syncPendingReviews.mock.calls.length;
    await vi.advanceTimersByTimeAsync(700_000);
    expect(syncPendingReviews.mock.calls.length).toBe(calls);
  });

  it('an offline device does NOT burn retries (the online event re-arms)', async () => {
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    pendingReviews.mockResolvedValue([pendingOp]);
    render(<OfflineAutoEngine />);
    await vi.advanceTimersByTimeAsync(700_000);
    expect(syncPendingReviews).not.toHaveBeenCalled();
  });
});

describe('the offline deck position — survives a refresh', () => {
  it('AllReviewRunner reports the position ONLY in offline mode', async () => {
    const { AllReviewRunner } = await import('@/app/review/all/all-review-runner');
    const onPositionChange = vi.fn();
    const entries = [
      { kind: 'legacy' as const, refKey: 'k1', legacyCard: {} as never },
      { kind: 'legacy' as const, refKey: 'k2', legacyCard: {} as never },
    ];
    const { rerender } = render(
      <AllReviewRunner entries={entries} loadFailed={false} offline onPositionChange={onPositionChange} />,
    );
    /* the initial position is reported once on mount */
    await waitFor(() => expect(onPositionChange).toHaveBeenCalledWith(0));
    /* online mode: no position reports (the server pointer owns the state) */
    onPositionChange.mockClear();
    rerender(<AllReviewRunner entries={entries} loadFailed={false} onPositionChange={onPositionChange} />);
    expect(onPositionChange).not.toHaveBeenCalled();
    cleanup();
    /* offline again: the resume index is reported (the pack's persisted one) */
    render(
      <AllReviewRunner
        entries={entries}
        loadFailed={false}
        offline
        initialIndex={1}
        onPositionChange={onPositionChange}
      />,
    );
    await waitFor(() => expect(onPositionChange).toHaveBeenCalledWith(1));
  });
});
