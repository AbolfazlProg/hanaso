/**
 * OFFLINE-FIRST CP-4 — the connection truth + the status dot's label law.
 *
 * Laws under test:
 *  - the state machine: offline event → grey offline (no probe); online
 *    event → amber reconnecting; probe ok → green online; probe fail → red
 *    unreachable;
 *  - NEVER over-poll: a failed probe schedules ONE 30s retry that fires
 *    only while still unreachable (canceled on success);
 *  - the engine's free evidence: markServerReachable/Unreachable update
 *    the state with zero probes;
 *  - the LABEL law (never color alone): each state maps to its exact
 *    Persian text; the pending-sync axis is NAMED, never confused with the
 *    connection (online + pending → amber with the count in the label;
 *    offline + pending → grey with the offline text — the pending count
 *    rides the offline surfaces, not the connection label);
 *  - the lazy-mount law: zero network before the first subscriber.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  getConnectionStatus,
  markServerReachable,
  markServerUnreachable,
  probeServer,
  subscribeConnectionStatus,
  detachConnectionListeners,
  type ConnectionStatus,
} from '@/modules/connection/health';
import { labelForConnection } from '@/components/connection/status-dot';

function okHealth(): Response {
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
}

describe('the connection truth (CP-4)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    detachConnectionListeners();
    vi.stubGlobal('window', {
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  afterEach(() => {
    detachConnectionListeners();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('probe ok → online (green); probe fail → unreachable (red) + ONE slow retry', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okHealth()));
    const first = await probeServer();
    expect(first).toBe(true);
    expect(getConnectionStatus()).toMatchObject({ state: 'online', serverReachable: true });

    /* the server dies: probe fails → red + a 30s retry scheduled */
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('server dead'));
    vi.stubGlobal('fetch', fetchMock);
    const second = await probeServer();
    expect(second).toBe(false);
    expect(getConnectionStatus().state).toBe('unreachable');

    /* the retry chain: exactly ONE probe per 30s while unreachable */
    fetchMock.mockClear();
    await vi.advanceTimersByTimeAsync(29_000);
    expect(fetchMock).not.toHaveBeenCalled(); // not yet
    await vi.advanceTimersByTimeAsync(1_500);
    expect(fetchMock).toHaveBeenCalledTimes(1); // the single slow retry

    /* recovery: the retry succeeds → online, the chain cancels */
    fetchMock.mockResolvedValue(okHealth());
    await vi.advanceTimersByTimeAsync(31_000);
    expect(getConnectionStatus().state).toBe('online');
    fetchMock.mockClear();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(fetchMock).not.toHaveBeenCalled(); // NO polling once online
  });

  it('the engine evidence: markServerReachable/Unreachable with ZERO probes', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okHealth()));
    await probeServer();

    markServerUnreachable();
    expect(getConnectionStatus()).toMatchObject({ state: 'unreachable', serverReachable: false });

    markServerReachable();
    expect(getConnectionStatus()).toMatchObject({ state: 'online', serverReachable: true });
    expect((fetch as unknown as ReturnType<typeof vi.fn>).mock.calls.length).toBeLessThanOrEqual(1);
  });

  it('subscribers receive every state change', async () => {
    const seen: ConnectionStatus[] = [];
    const unsubscribe = subscribeConnectionStatus((s) => seen.push({ ...s }));
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(okHealth()));
    await probeServer();
    markServerUnreachable();
    unsubscribe();
    const states = seen.map((s) => s.state);
    expect(states).toContain('online');
    expect(states).toContain('unreachable');
    /* a post-unsubscribe change never reaches the detached listener */
    const len = seen.length;
    markServerReachable();
    expect(seen.length).toBe(len);
  });

  it('the lazy-mount law: zero network before the first subscriber', () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    getConnectionStatus(); // reading is free
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('the status dot LABEL law (CP-4 — never color alone)', () => {
  it('each state names its exact condition', () => {
    expect(labelForConnection({ state: 'online', serverReachable: true, lastCheckedAt: 1 }, 0).text).toContain(
      'برقرار است',
    );
    expect(labelForConnection({ state: 'offline', serverReachable: null, lastCheckedAt: null }, 3).text).toContain(
      'قطع است',
    );
    expect(labelForConnection({ state: 'unreachable', serverReachable: false, lastCheckedAt: 1 }, 0).text).toContain(
      'در دسترس نیست',
    );
    expect(labelForConnection({ state: 'reconnecting', serverReachable: null, lastCheckedAt: null }, 0).text).toContain(
      'برقراری اتصال',
    );
    expect(labelForConnection({ state: 'unknown', serverReachable: null, lastCheckedAt: null }, 0).text).toContain(
      'بررسی',
    );
  });

  it('online + pending sync → AMBER with the count NAMED (never confused with the connection)', () => {
    const label = labelForConnection({ state: 'online', serverReachable: true, lastCheckedAt: 1 }, 4);
    expect(label.amber).toBe(true);
    expect(label.text).toContain('۴');
    expect(label.text).toContain('همگام‌سازی');
    /* the connection itself is still stated as up — the two axes never blend */
    expect(label.text).toContain('اتصال برقرار است');
  });

  it('offline + pending sync stays GREY (the offline surfaces own the pending story)', () => {
    const label = labelForConnection({ state: 'offline', serverReachable: null, lastCheckedAt: null }, 9);
    expect(label.amber).toBe(false);
    expect(label.text).not.toContain('همگام‌سازی');
  });

  it('unreachable is never amber (a red state is never softened by pending sync)', () => {
    const label = labelForConnection({ state: 'unreachable', serverReachable: false, lastCheckedAt: 1 }, 7);
    expect(label.amber).toBe(false);
    expect(label.text).toContain('در دسترس نیست');
  });
});
