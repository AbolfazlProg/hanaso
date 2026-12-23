/**
 * HANASO — the offline review MODE (FINAL-UX CP-6; OFFLINE-FIRST CP-2,
 * 2026-12-23: ONE door + the server-copy law).
 *
 * ONE choice, three behaviors:
 *  - auto   (DEFAULT): after login, while online, the deck prepares itself
 *                     (no button), refreshes once per browser session so new
 *                     cards/changes land, and the queue syncs on reconnect;
 *  - manual: the learner presses prepare and controls every download;
 *  - off:   no NEW preparation (auto and manual both disabled).
 *
 * The law: turning the mode off (or changing it) NEVER deletes the prepared
 * pack, the pending review events, or the cached assets — the sync engine
 * stays alive in every mode so offline reviews can never be lost.
 *
 * CP-2 — the ONE door (`applyOfflineMode`) + the reconcile law:
 *  - every mode change goes through ONE function: the localStorage truth is
 *    written instantly (offline included — engines honor it on their next
 *    mount), the server copy is posted best-effort, and a FAILED post (the
 *    offline case) is recorded as a PENDING FLUSH that the auto engine
 *    replays on the next online moment (the mode change survives a refresh,
 *    a browser restart and a re-login);
 *  - a FRESH device (no localStorage copy) ADOPTS the server-persisted mode
 *    on the first online load (G11 closed: the server copy is no longer
 *    write-only);
 *  - surfaces re-render through the `hanaso:offline-mode` event.
 */
export const OFFLINE_MODE_CHOICES = ['auto', 'manual', 'off'] as const;
export type OfflineModeChoice = (typeof OFFLINE_MODE_CHOICES)[number];

export const DEFAULT_OFFLINE_MODE: OfflineModeChoice = 'auto';

export function normalizeOfflineMode(value: unknown): OfflineModeChoice {
  return typeof value === 'string' && (OFFLINE_MODE_CHOICES as readonly string[]).includes(value)
    ? (value as OfflineModeChoice)
    : DEFAULT_OFFLINE_MODE;
}

/** localStorage mirror — the instant client truth (the server copy persists). */
export const OFFLINE_MODE_KEY = 'hanaso.offlineMode.v1';

/** The window event every open surface listens to (one source of truth). */
export const OFFLINE_MODE_EVENT = 'hanaso:offline-mode';

export function readOfflineMode(): OfflineModeChoice {
  try {
    if (typeof window === 'undefined') return DEFAULT_OFFLINE_MODE;
    return normalizeOfflineMode(window.localStorage.getItem(OFFLINE_MODE_KEY));
  } catch {
    return DEFAULT_OFFLINE_MODE;
  }
}

export function writeOfflineMode(mode: OfflineModeChoice): void {
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(OFFLINE_MODE_KEY, mode);
  } catch {
    /* blocked storage — the server copy still persists */
  }
}

function dispatchModeEvent(mode: OfflineModeChoice): void {
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(OFFLINE_MODE_EVENT, { detail: { mode } }));
    }
  } catch {
    /* no CustomEvent (ancient embed) — surfaces re-read on their next mount */
  }
}

/* ------------------------------------------------- the pending server flush */

/** A mode change whose server POST failed (offline) — replayed on reconnect. */
export const OFFLINE_MODE_FLUSH_KEY = 'hanaso.offlineMode.pendingServerSync.v1';

export interface PendingModeFlush {
  mode: OfflineModeChoice;
  at: number;
}

export function readPendingModeFlush(): PendingModeFlush | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(OFFLINE_MODE_FLUSH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { mode?: unknown; at?: unknown };
    if (typeof parsed.mode !== 'string' || typeof parsed.at !== 'number') return null;
    return { mode: normalizeOfflineMode(parsed.mode), at: parsed.at };
  } catch {
    return null;
  }
}

function writePendingModeFlush(flush: PendingModeFlush): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(OFFLINE_MODE_FLUSH_KEY, JSON.stringify(flush));
    }
  } catch {
    /* blocked storage — the local truth already applied; the server copy
     * catches up the next time the surface posts successfully */
  }
}

export function clearPendingModeFlush(): void {
  try {
    if (typeof window !== 'undefined') window.localStorage.removeItem(OFFLINE_MODE_FLUSH_KEY);
  } catch {
    /* nothing to clear */
  }
}

/** Posts the server copy; true = delivered (2xx), false = retry later. */
async function postModeToServer(mode: OfflineModeChoice): Promise<boolean> {
  try {
    const res = await fetch('/api/settings/prefs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ offlineMode: mode }),
    });
    return res.ok;
  } catch {
    return false; // offline / dropped mid-post — keep the flush
  }
}

/* ----------------------------------------------------------- the ONE door */

export interface ApplyOfflineModeOutcome {
  mode: OfflineModeChoice;
  /** true when the server copy landed immediately; false = queued flush. */
  serverSynced: boolean;
}

/**
 * The ONE mode door (CP-2): every surface (the review box, the settings
 * category) changes the mode through HERE and nowhere else.
 *
 * Offline-safe by design: the local truth applies instantly, the server copy
 * is attempted, and a failure is recorded as the pending flush — never an
 * error the learner has to manage.
 */
export async function applyOfflineMode(mode: OfflineModeChoice): Promise<ApplyOfflineModeOutcome> {
  writeOfflineMode(mode);
  dispatchModeEvent(mode);
  const delivered = await postModeToServer(mode);
  if (delivered) {
    clearPendingModeFlush();
    return { mode, serverSynced: true };
  }
  writePendingModeFlush({ mode, at: Date.now() });
  return { mode, serverSynced: false };
}

/* ------------------------------------------------------- the reconcile law */

/**
 * The engine's reconcile pass (mount + every 'online'):
 *  1. a PENDING FLUSH is replayed to the server the moment the network is
 *     back (an offline mode change is never silently lost);
 *  2. a FRESH device (no localStorage copy) ADOPTS the server-persisted
 *     mode — G11: the server copy finally reads back.
 * Cheap by law: zero network when there is nothing to flush/adopt.
 */
export async function reconcileOfflineMode(): Promise<void> {
  if (typeof window === 'undefined' || !navigator.onLine) return;

  const flush = readPendingModeFlush();
  if (flush) {
    const delivered = await postModeToServer(flush.mode);
    if (delivered) clearPendingModeFlush();
    return;
  }

  try {
    if (window.localStorage.getItem(OFFLINE_MODE_KEY) !== null) return; // this device already chose
    const res = await fetch('/api/settings/prefs');
    if (!res.ok) return; // guest / transient — the default stands
    const json = (await res.json()) as { ok?: boolean; data?: { offlineMode?: unknown } };
    if (!json.ok || !json.data) return;
    const adopted = normalizeOfflineMode(json.data.offlineMode);
    if (json.data.offlineMode === undefined) return; // the account never chose — the default stands
    writeOfflineMode(adopted);
    dispatchModeEvent(adopted);
  } catch {
    /* offline probe failed — the next online pass retries */
  }
}

/** Once-per-browser-session marker for the AUTO prepare (no repeat storms). */
export const AUTO_PREPARED_FLAG = 'hanaso.offline.autoPrepared.v1';

export function isAutoPreparedThisSession(): boolean {
  try {
    if (typeof window === 'undefined') return true;
    return window.sessionStorage.getItem(AUTO_PREPARED_FLAG) === '1';
  } catch {
    return true;
  }
}

export function markAutoPrepared(): void {
  try {
    if (typeof window !== 'undefined') window.sessionStorage.setItem(AUTO_PREPARED_FLAG, '1');
  } catch {
    /* blocked storage — the pack presence check still dedupes */
  }
}
