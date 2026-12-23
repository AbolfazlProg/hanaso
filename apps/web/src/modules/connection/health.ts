/**
 * HANASO — the connection truth (OFFLINE-FIRST CP-4, 2026-12-23).
 *
 * The header status dot's ONE source of truth. The law (never
 * navigator.onLine alone):
 *  - the BROWSER's online/offline events set the floor: no network →
 *    `offline` (grey), no probe needed;
 *  - a LIGHT health probe (`GET /api/health`, no-store, 6s abort) confirms
 *    REAL reachability — the classic lie is «online» with the server dead:
 *    probe fail → `unreachable` (red);
 *  - `reconnecting` (amber) is the transitional truth: the browser went
 *    online but the probe has not confirmed the server yet;
 *  - the ENGINE's own results are free evidence: a successful sync marks
 *    the server reachable without any probe; a failed one marks it
 *    unreachable;
 *  - NEVER over-poll: the probe runs on (a) the first subscriber mount,
 *    (b) every 'online' event, (c) a 30-SECOND slow retry chain ONLY while
 *    unreachable (canceled the moment the server answers). No interval
 *    polling, ever.
 *
 * The sync-pending count is a SEPARATE axis (never confused with the
 * connection): the DOT may go amber while events await sync, but its
 * accessible label always names the exact condition — the connection
 * state AND/OR the pending count, never one masquerading as the other.
 */
export type ConnectionState = 'unknown' | 'online' | 'offline' | 'reconnecting' | 'unreachable';

export interface ConnectionStatus {
  state: ConnectionState;
  /** The last probe/engine evidence about the SERVER (null = never checked). */
  serverReachable: boolean | null;
  lastCheckedAt: number | null;
}

const RETRY_WHILE_UNREACHABLE_MS = 30_000;
const HEARTBEAT_WHILE_ONLINE_MS = 5 * 60_000;
const PROBE_TIMEOUT_MS = 6_000;

const listeners = new Set<(status: ConnectionStatus) => void>();
let status: ConnectionStatus = { state: 'unknown', serverReachable: null, lastCheckedAt: null };
let nextCheckTimer: ReturnType<typeof setTimeout> | null = null;
let mounted = false;

export function getConnectionStatus(): ConnectionStatus {
  return status;
}

export function subscribeConnectionStatus(listener: (status: ConnectionStatus) => void): () => void {
  listeners.add(listener);
  /* The first subscriber mounts the listeners + the initial probe (the
   * lazy-mount law: zero network before anyone shows the dot). */
  if (!mounted && typeof window !== 'undefined') {
    mounted = true;
    window.addEventListener('online', onBrowserOnline);
    window.addEventListener('offline', onBrowserOffline);
    if (navigator.onLine === false) {
      update({ state: 'offline', serverReachable: null });
    } else {
      void probeServer();
    }
  }
  return () => {
    listeners.delete(listener);
  };
}

/** Test/dev helper — detaches the global listeners (fresh mount per test). */
export function detachConnectionListeners(): void {
  if (typeof window !== 'undefined') {
    window.removeEventListener('online', onBrowserOnline);
    window.removeEventListener('offline', onBrowserOffline);
  }
  cancelNextCheck();
  mounted = false;
}

function update(patch: Partial<ConnectionStatus>): void {
  status = { ...status, ...patch };
  listeners.forEach((l) => l(status));
}

function cancelNextCheck(): void {
  if (nextCheckTimer !== null) {
    clearTimeout(nextCheckTimer);
    nextCheckTimer = null;
  }
}

/**
 * The ADAPTIVE next check (the never-over-poll law): 30 seconds while
 * unreachable (a slow recovery retry), 5 MINUTES while online (a slow
 * heartbeat so a long-lived PWA tab stays honest when the server dies
 * silently — 12 requests/hour is not polling), nothing while offline or
 * transitional (the in-flight probe or the browser events own those).
 */
function scheduleNextCheck(): void {
  cancelNextCheck();
  if (status.state === 'unreachable') {
    nextCheckTimer = setTimeout(() => {
      nextCheckTimer = null;
      if (status.state === 'unreachable') void probeServer();
    }, RETRY_WHILE_UNREACHABLE_MS);
  } else if (status.state === 'online') {
    nextCheckTimer = setTimeout(() => {
      nextCheckTimer = null;
      if (status.state === 'online') void probeServer();
    }, HEARTBEAT_WHILE_ONLINE_MS);
  }
}

function onBrowserOffline(): void {
  cancelNextCheck();
  update({ state: 'offline' });
}

function onBrowserOnline(): void {
  /* The browser CLAIMS online — the transitional truth until the probe
   * confirms the server (amber, not green). */
  update({ state: 'reconnecting' });
  void probeServer();
}

/** The health probe — light, no-store, time-boxed. */
export async function probeServer(): Promise<boolean> {
  let reachable = false;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
    try {
      const res = await fetch('/api/health', { cache: 'no-store', signal: controller.signal });
      reachable = res.ok;
    } finally {
      clearTimeout(timeout);
    }
  } catch {
    reachable = false; // offline / timeout / DNS — all honest «unreachable»
  }
  const browserOnline = typeof navigator === 'undefined' || navigator.onLine !== false;
  update({
    state: browserOnline ? (reachable ? 'online' : 'unreachable') : 'offline',
    serverReachable: reachable,
    lastCheckedAt: Date.now(),
  });
  scheduleNextCheck();
  return reachable;
}

/** Free evidence from the engine: a successful API round-trip. */
export function markServerReachable(): void {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  update({ state: 'online', serverReachable: true, lastCheckedAt: Date.now() });
  scheduleNextCheck();
}

/** Free evidence from the engine: a failed API round-trip (not a browser
 * offline event — that path owns the grey state). */
export function markServerUnreachable(): void {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  update({ state: 'unreachable', serverReachable: false, lastCheckedAt: Date.now() });
  scheduleNextCheck();
}

/** The pending-sync axis (separate from the connection, by law). */
export async function pendingSyncCount(): Promise<number> {
  let count = 0;
  try {
    const { pendingReviewCount } = await import('../offline/reviews');
    count += await pendingReviewCount();
  } catch {
    /* storage unavailable — the count stays honest at 0 additional */
  }
  try {
    const { walkEventCount } = await import('../offline/walk-queue');
    count += await walkEventCount();
  } catch {
    /* same law */
  }
  return count;
}
