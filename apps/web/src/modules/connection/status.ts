/**
 * HANASO — the connection status store (OFFLINE-FIRST CP-4, 2026-12-23).
 *
 * The header dot's truth — THREE states, never conflated:
 *  - 'online'  (green): the HANASO SERVER answered /api/health — not just
 *    `navigator.onLine` (the device's internet can be up while the server
 *    is down; the probe tells them apart);
 *  - 'offline' (red/gray): the browser reported offline OR the probe
 *    failed while the device claims online (server unreachable — the
 *    tooltip names WHICH);
 *  - 'syncing' (yellow): reconnecting/syncing the queued events — an
 *    ACTIVITY state, never a connectivity claim.
 *
 * The bounded probe law: on mount when online, on every 'online' browser
 * event, on route changes, and at most every PROBE_INTERVAL_MS (30s) while
 * a page is open and VISIBLE — never a tight loop. The 'offline' browser
 * event flips the state INSTANTLY (no probe needed); the 'online' event
 * re-probes immediately (the reconnect restores the real state).
 *
 * SSR-safe: the store is client-only; a server render reads the default
 * ('online' — the honest optimistic shell; the first client probe
 * corrects it within a moment).
 */
export type ConnectionState = 'online' | 'offline' | 'syncing';

export interface ConnectionStatus {
  state: ConnectionState;
  /** True when the DEVICE reported offline (vs the server being down). */
  deviceOffline: boolean;
  /** True when the sync engine is sending queued events RIGHT NOW. */
  syncActive: boolean;
  /** Queued offline events waiting for the sync (0 = none). */
  pending: number;
  lastCheckedAt: number | null;
}

const PROBE_INTERVAL_MS = 30_000;
const PROBE_TIMEOUT_MS = 4000;

let status: ConnectionStatus = {
  state: 'online',
  deviceOffline: false,
  syncActive: false,
  pending: 0,
  lastCheckedAt: null,
};

const listeners = new Set<(status: ConnectionStatus) => void>();

function update(patch: Partial<ConnectionStatus>): void {
  status = { ...status, ...patch };
  listeners.forEach((listener) => listener(status));
}

export function getConnectionStatus(): ConnectionStatus {
  return status;
}

export function subscribeConnectionStatus(listener: (status: ConnectionStatus) => void): () => void {
  listeners.add(listener);
  listener(status);
  return () => {
    listeners.delete(listener);
  };
}

/* ---------------------------------------------------------------- the probe */

let lastProbeAt = 0;
let probeInFlight: Promise<boolean> | null = null;

async function probeServerOnce(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
    const res = await fetch('/api/health', { cache: 'no-store', signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return false;
    const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return json?.ok === true;
  } catch {
    return false;
  }
}

/**
 * The bounded probe. Returns whether the server is reachable (and updates
 * the store). A probe runs AT MOST every PROBE_INTERVAL_MS unless `force`
 * (the browser 'online' event / a reconnect) — the no-over-polling law:
 * route-change calls within the window reuse the fresh-enough truth.
 */
export function probeConnection(force = false): Promise<boolean> {
  const now = Date.now();
  if (probeInFlight) return probeInFlight;
  if (!force && status.lastCheckedAt !== null && now - lastProbeAt < PROBE_INTERVAL_MS) {
    /* the fresh-enough truth stands (no probe storm on route changes) */
    return Promise.resolve(status.state === 'online');
  }
  lastProbeAt = now;
  probeInFlight = (async () => {
    const reachable = await probeServerOnce();
    probeInFlight = null;
    update({
      state: reachable ? (status.syncActive ? 'syncing' : 'online') : status.syncActive ? 'syncing' : 'offline',
      deviceOffline: typeof navigator !== 'undefined' && navigator.onLine === false,
      lastCheckedAt: Date.now(),
    });
    return reachable;
  })();
  return probeInFlight;
}

/* -------------------------------------------------- the browser event wiring */

type Unsubscribe = () => void;

/** Wire the browser events (client mount). Idempotent per call. */
export function wireConnectionEvents(): Unsubscribe {
  if (typeof window === 'undefined') return () => undefined;

  const onOffline = () => {
    /* INSTANT: the device is offline — no probe needed. */
    update({ state: 'offline', deviceOffline: true });
  };
  const onOnline = () => {
    /* the reconnect re-probes immediately (the real state, not a guess). */
    update({ deviceOffline: false });
    void probeConnection(true);
  };
  const onVisible = () => {
    /* a visible page keeps at most one probe per 30s. */
    if (document.visibilityState === 'visible') void probeConnection();
  };

  window.addEventListener('offline', onOffline);
  window.addEventListener('online', onOnline);
  document.addEventListener('visibilitychange', onVisible);

  return () => {
    window.removeEventListener('offline', onOffline);
    window.removeEventListener('online', onOnline);
    document.removeEventListener('visibilitychange', onVisible);
  };
}

/* ------------------------------------------------------- the sync reflection */

/**
 * The sync engine reports its activity (NEVER conflated with connectivity):
 * syncing=true → the yellow state; syncing done with pending>0 while the
 * server is reachable → still yellow (events waiting); pending=0 → the
 * state returns to the probe's truth.
 */
export function reportSyncActivity(input: { syncing: boolean; pending: number }): void {
  const syncActive = input.syncing === true;
  const pending = Math.max(0, input.pending | 0);
  let next: ConnectionState;
  if (syncActive || (pending > 0 && status.state !== 'offline')) {
    next = 'syncing';
  } else if (status.state === 'syncing') {
    next = status.deviceOffline ? 'offline' : 'online';
  } else {
    next = status.state;
  }
  update({ syncActive, pending, state: next });
}

/** Test helper — reset the singleton for a clean case. */
export function resetConnectionStatusForTests(): void {
  status = { state: 'online', deviceOffline: false, syncActive: false, pending: 0, lastCheckedAt: null };
  lastProbeAt = 0;
  probeInFlight = null;
  listeners.clear();
}
