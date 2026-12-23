// @vitest-environment jsdom
/**
 * OFFLINE-FIRST CP-4 — the connection status store's laws.
 *
 *  - the probe tells the SERVER's truth apart from navigator.onLine (a
 *    failing health probe while the device claims online → offline with
 *    deviceOffline=false — the server is down, not the internet);
 *  - the browser 'offline' event flips INSTANTLY (no probe);
 *  - the 'online' event re-probes FORCED (the reconnect restores truth);
 *  - the probe is BOUNDED: calls within the 30s window reuse the
 *    fresh-enough truth (no polling storm on route changes);
 *  - the sync reflection never conflates: syncing/pending → yellow;
 *    pending=0 → back to the probe's truth; offline stays offline.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  getConnectionStatus,
  probeConnection,
  reportSyncActivity,
  resetConnectionStatusForTests,
  subscribeConnectionStatus,
  wireConnectionEvents,
} from '@/modules/connection/status';

function healthResponse(ok = true, status = 200): Response {
  return new Response(JSON.stringify({ ok, status: 'ok' }), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

describe('the connection store', () => {
  beforeEach(() => {
    resetConnectionStatusForTests();
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => healthResponse()),
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('a healthy probe → online', async () => {
    await probeConnection(true);
    expect(getConnectionStatus().state).toBe('online');
    expect(getConnectionStatus().lastCheckedAt).not.toBeNull();
  });

  it('a failing probe while the device claims online → offline, deviceOffline=false (the SERVER is down)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('err', { status: 503 })),
    );
    await probeConnection(true);
    const status = getConnectionStatus();
    expect(status.state).toBe('offline');
    expect(status.deviceOffline).toBe(false);
  });

  it('the browser offline event flips INSTANTLY (deviceOffline=true) — the online event re-probes', async () => {
    const seen: string[] = [];
    const unsubscribe = subscribeConnectionStatus((s) => seen.push(s.state));
    const unwire = wireConnectionEvents();
    window.dispatchEvent(new Event('offline'));
    expect(getConnectionStatus().state).toBe('offline');
    expect(getConnectionStatus().deviceOffline).toBe(true);
    window.dispatchEvent(new Event('online'));
    await vi.waitFor(() => expect(getConnectionStatus().state).toBe('online')); // the forced probe restored truth
    unwire();
    unsubscribe();
    expect(seen).toContain('offline');
  });

  it('the probe is bounded — a call within the window does NOT re-fetch', async () => {
    const fetchMock = vi.fn(async () => healthResponse());
    vi.stubGlobal('fetch', fetchMock);
    await probeConnection(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await probeConnection(); // within 30s — reuses the truth
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(getConnectionStatus().state).toBe('online');
  });

  it('the sync reflection is NEVER conflated with connectivity', async () => {
    await probeConnection(true);
    reportSyncActivity({ syncing: true, pending: 7 });
    expect(getConnectionStatus().state).toBe('syncing');
    expect(getConnectionStatus().pending).toBe(7);
    /* pending while the server is reachable stays yellow */
    reportSyncActivity({ syncing: false, pending: 3 });
    expect(getConnectionStatus().state).toBe('syncing');
    /* zero pending returns to the probe truth */
    reportSyncActivity({ syncing: false, pending: 0 });
    expect(getConnectionStatus().state).toBe('online');
    /* offline stays offline regardless of the sync report */
    const unwire = wireConnectionEvents();
    window.dispatchEvent(new Event('offline'));
    reportSyncActivity({ syncing: false, pending: 5 });
    expect(getConnectionStatus().state).toBe('offline');
    unwire();
  });
});
