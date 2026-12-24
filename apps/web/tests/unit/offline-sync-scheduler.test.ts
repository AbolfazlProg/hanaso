/**
 * UX/OFFLINE/PERF/REVIEW CP-4 — the sync scheduler's laws.
 *
 *  1. THE BACKOFF LADDER: 15s → 30s → 60s → 120s → 300s → 600s → 900s (the
 *     cap repeats); a full success RESETS the ladder to the first step;
 *     arming clears any pending timer (never a double timer).
 *  2. THE STATUS VOCABULARY (one derivation law): offline / syncing /
 *     error / pending / synced — the exact states every sync surface shows.
 *  3. THE BACKGROUND SYNC REGISTRATION: the tag `hanaso-sync` registers
 *     through registration.sync when supported, NEVER throws (the
 *     foreground triggers own unsupported browsers), and the enqueue hook
 *     (notifySyncEnqueued) never blocks the enqueue.
 *  4. THE VISIBILITY WIRING: the listeners land on visibilitychange +
 *     focus and unwire cleanly.
 *  5. THE SW CONTRACT (v13): the sync handler + the worker-side replay in
 *     sw.js — delete only after 2xx + ok, the clientWalkEventId dedupe key,
 *     the learner law (current-learner meta + legacy, never another
 *     learner's events).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  SYNC_BACKOFF_STEPS_S,
  SYNC_BACKOFF_TAG,
  armSyncBackoff,
  clearSyncBackoff,
  registerBackgroundSync,
  notifySyncEnqueued,
  syncBackoffStep,
  syncStateOf,
  wireVisibilityRetry,
} from '@/modules/offline/sync-scheduler';

describe('CP-4 the backoff ladder', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    clearSyncBackoff();
  });
  afterEach(() => {
    clearSyncBackoff();
    vi.useRealTimers();
  });

  it('walks the ladder in order (15s first, then 30s)', () => {
    expect(SYNC_BACKOFF_STEPS_S).toEqual([15, 30, 60, 120, 300, 600, 900]);
    const retry = vi.fn();
    armSyncBackoff(retry);
    expect(retry).not.toHaveBeenCalled();
    /* 1s before the 15s step: still silent */
    vi.advanceTimersByTime(14 * 1000);
    expect(retry).not.toHaveBeenCalled();
    vi.advanceTimersByTime(2 * 1000);
    expect(retry).toHaveBeenCalledTimes(1);
  });

  it('each arming clears the previous timer (never a double timer)', () => {
    const retry = vi.fn();
    armSyncBackoff(retry);
    armSyncBackoff(retry);
    armSyncBackoff(retry);
    vi.advanceTimersByTime(SYNC_BACKOFF_STEPS_S[0]! * 1000 + 1);
    expect(retry).toHaveBeenCalledTimes(1); // only the LAST timer fired
  });

  it('a full success resets the ladder to the first step', () => {
    const retry = vi.fn();
    armSyncBackoff(retry); // step 0
    vi.advanceTimersByTime(SYNC_BACKOFF_STEPS_S[0]! * 1000);
    expect(retry).toHaveBeenCalledTimes(1);
    armSyncBackoff(retry); // step 1 (30s)
    clearSyncBackoff(); // the full success
    expect(syncBackoffStep()).toBe(0);
    armSyncBackoff(retry); // fresh ladder → 15s again
    vi.advanceTimersByTime(SYNC_BACKOFF_STEPS_S[0]! * 1000);
    expect(retry).toHaveBeenCalledTimes(2);
  });
});

describe('CP-4 the status vocabulary (one derivation law)', () => {
  it('offline + queued → offline (waiting for the network — never an error)', () => {
    expect(syncStateOf({ online: false, pending: 4, syncing: false, lastError: null })).toBe('offline');
  });
  it('a running pass → syncing (even offline)', () => {
    expect(syncStateOf({ online: false, pending: 6, syncing: true, lastError: null })).toBe('syncing');
  });
  it('the last online pass failed → error', () => {
    expect(syncStateOf({ online: true, pending: 6, syncing: false, lastError: 'sync-failed' })).toBe('error');
  });
  it('queued + online + no error yet → pending', () => {
    expect(syncStateOf({ online: true, pending: 6, syncing: false, lastError: null })).toBe('pending');
  });
  it('nothing queued → synced', () => {
    expect(syncStateOf({ online: true, pending: 0, syncing: false, lastError: 'sync-failed' })).toBe('synced');
    expect(syncStateOf({ online: false, pending: 0, syncing: false, lastError: null })).toBe('synced');
  });
});

describe('CP-4 background sync registration (guarded, never blocking)', () => {
  it('registers the hanaso-sync tag when sync is supported', async () => {
    const register = vi.fn(async () => undefined);
    vi.stubGlobal('navigator', {
      serviceWorker: { ready: Promise.resolve({ sync: { register } }) },
    });
    await registerBackgroundSync();
    expect(register).toHaveBeenCalledWith(SYNC_BACKOFF_TAG);
    expect(SYNC_BACKOFF_TAG).toBe('hanaso-sync');
    vi.unstubAllGlobals();
  });

  it('never throws when unsupported (the foreground triggers own the retry)', async () => {
    vi.stubGlobal('navigator', { serviceWorker: { ready: Promise.resolve({}) } });
    await expect(registerBackgroundSync()).resolves.toBeUndefined();
    expect(() => notifySyncEnqueued()).not.toThrow(); // fire-and-forget, never blocks
    vi.unstubAllGlobals();
  });
});

describe('CP-4 the visibility wiring', () => {
  it('lands the listeners on visibilitychange + focus and unwires cleanly', () => {
    const docAdd = vi.fn();
    const docRemove = vi.fn();
    const winAdd = vi.fn();
    const winRemove = vi.fn();
    const realDoc = globalThis.document;
    const realWin = globalThis.window;
    vi.stubGlobal('document', { visibilityState: 'visible', addEventListener: docAdd, removeEventListener: docRemove });
    vi.stubGlobal('window', { addEventListener: winAdd, removeEventListener: winRemove });
    const retry = vi.fn();
    const unwire = wireVisibilityRetry(retry);
    expect(docAdd).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
    expect(winAdd).toHaveBeenCalledWith('focus', expect.any(Function));
    unwire();
    expect(docRemove).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
    expect(winRemove).toHaveBeenCalledWith('focus', expect.any(Function));
    vi.stubGlobal('document', realDoc);
    vi.stubGlobal('window', realWin);
    vi.unstubAllGlobals();
  });
});

describe('CP-4 the sw.js v13 contract (the closed-page replay)', () => {
  const sw = readFileSync(join(process.cwd(), 'public/sw.js'), 'utf8');

  it('is v13 and owns the sync handler for the hanaso-sync tag', () => {
    expect(sw).toContain("const VERSION = 'hanaso-pwa-v13'");
    expect(sw).toContain("const SYNC_TAG = 'hanaso-sync'");
    expect(sw).toMatch(/addEventListener\('sync'/);
  });

  it('replays BOTH queues (pending reviews + walks) with the idempotent keys', () => {
    /* the walk replay body carries clientWalkEventId — the 0026 dedupe key */
    expect(sw).toContain('clientWalkEventId: ev.id');
    /* the review replay posts to the op's own endpoint */
    expect(sw).toMatch(/fetch\(op\.endpoint/);
    /* delete only after 2xx + ok — the page twin's law */
    expect(sw).toMatch(/res\.ok && json && json\.ok/);
    expect(sw).toMatch(/wres\.ok && wjson && wjson\.ok/);
  });

  it('respects the learner law (the current-learner meta + legacy, never another learner)', () => {
    expect(sw).toContain("META_CURRENT_LEARNER = 'current-learner'");
    /* an exact-scope read: the worker concats legacy itself */
    expect(sw).toContain('r.learnerId === learnerId');
    /* no current learner → nothing replays (the page path owns it) */
    expect(sw).toContain('if (!scope) {');
  });

  it('tells open pages when the worker replay finished (the badge re-reads)', () => {
    expect(sw).toContain("'hanaso:pending-synced'");
  });
});
