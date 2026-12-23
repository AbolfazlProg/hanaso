/**
 * OFFLINE-FIRST CP-2 — the ONE mode door + the reconcile law.
 *
 * Laws under test:
 *  - applyOfflineMode: the localStorage truth lands INSTANTLY; the server
 *    copy posts; a delivered post leaves no pending flush;
 *  - an OFFLINE mode change (post fails): local truth still applies, the
 *    pending flush is recorded — the choice is never lost;
 *  - reconcile: a pending flush is replayed on the next online pass (cleared
 *    on success, kept on failure);
 *  - reconcile: a FRESH device (no localStorage copy) adopts the
 *    server-persisted mode (G11); a device that already chose does ZERO
 *    network; an account that never chose keeps the default.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { state } = vi.hoisted(() => ({
  state: {
    storage: new Map<string, string>(),
    events: [] as string[],
  },
}));

function fakeWindow() {
  return {
    localStorage: {
      getItem: (key: string) => state.storage.get(key) ?? null,
      setItem: (key: string, value: string) => void state.storage.set(key, value),
      removeItem: (key: string) => void state.storage.delete(key),
    },
    dispatchEvent: (e: { type?: string }) => void state.events.push(String(e?.type ?? 'unknown')),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  };
}

import {
  applyOfflineMode,
  clearPendingModeFlush,
  OFFLINE_MODE_FLUSH_KEY,
  OFFLINE_MODE_KEY,
  readOfflineMode,
  readPendingModeFlush,
  reconcileOfflineMode,
} from '@/modules/offline/mode';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
}

describe('the ONE mode door + reconcile (CP-2)', () => {
  beforeEach(() => {
    state.storage.clear();
    state.events.length = 0;
    vi.stubGlobal('window', fakeWindow());
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('applyOfflineMode: local truth instantly, server copy posted, no flush left', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal('fetch', fetchMock);

    const outcome = await applyOfflineMode('manual');

    expect(outcome).toEqual({ mode: 'manual', serverSynced: true });
    expect(readOfflineMode()).toBe('manual');
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/settings/prefs',
      expect.objectContaining({ method: 'POST', body: JSON.stringify({ offlineMode: 'manual' }) }),
    );
    expect(state.storage.get(OFFLINE_MODE_FLUSH_KEY)).toBeUndefined();
    expect(state.events).toContain('hanaso:offline-mode');
  });

  it('an OFFLINE mode change: local truth applies, the pending flush is recorded', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));

    const outcome = await applyOfflineMode('off');

    expect(outcome).toEqual({ mode: 'off', serverSynced: false });
    expect(readOfflineMode()).toBe('off'); // engines honor it immediately — no reload needed
    const flush = readPendingModeFlush();
    expect(flush?.mode).toBe('off');
    expect(typeof flush?.at).toBe('number');
  });

  it('reconcile replays a pending flush on reconnect and clears it on success', async () => {
    state.storage.set(OFFLINE_MODE_KEY, 'off');
    state.storage.set(OFFLINE_MODE_FLUSH_KEY, JSON.stringify({ mode: 'off', at: Date.now() }));
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal('fetch', fetchMock);

    await reconcileOfflineMode();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[1]?.body).toBe(JSON.stringify({ offlineMode: 'off' }));
    expect(readPendingModeFlush()).toBeNull();
    expect(readOfflineMode()).toBe('off');
  });

  it('a failed flush replay KEEPS the flush (never silently dropped)', async () => {
    state.storage.set(OFFLINE_MODE_FLUSH_KEY, JSON.stringify({ mode: 'manual', at: Date.now() }));
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 500 })));

    await reconcileOfflineMode();

    expect(readPendingModeFlush()?.mode).toBe('manual');
  });

  it('a FRESH device adopts the server-persisted mode (G11)', async () => {
    /* no OFFLINE_MODE_KEY in localStorage — this device never chose */
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({ ok: true, data: { offlineMode: 'manual' } }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await reconcileOfflineMode();

    expect(readOfflineMode()).toBe('manual');
    expect(state.events).toContain('hanaso:offline-mode');
  });

  it('a device that already chose does ZERO network in reconcile', async () => {
    state.storage.set(OFFLINE_MODE_KEY, 'auto');
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await reconcileOfflineMode();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(readOfflineMode()).toBe('auto');
  });

  it('an account that never chose keeps the default (no adopt)', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({ ok: true, data: { timezone: 'Asia/Tehran' } }), // no offlineMode field
    );
    vi.stubGlobal('fetch', fetchMock);

    await reconcileOfflineMode();

    expect(readOfflineMode()).toBe('auto'); // the default stands
    expect(state.storage.has(OFFLINE_MODE_KEY)).toBe(false);
  });

  it('clearPendingModeFlush is a pure local operation (logout never calls it with data left)', () => {
    state.storage.set(OFFLINE_MODE_FLUSH_KEY, JSON.stringify({ mode: 'off', at: 1 }));
    clearPendingModeFlush();
    expect(readPendingModeFlush()).toBeNull();
  });
});
