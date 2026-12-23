/**
 * HANASO — the offline review MODE (FINAL-UX CP-6).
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

/* ---------------------------------------------------- the manual-sync opt-in */

/**
 * OFFLINE-FIRST CP-2 — the SEPARATE manual-sync setting (default FALSE):
 * in download mode «manual», review-event SYNC stays AUTOMATIC unless the
 * learner explicitly opts in here. The setting NEVER deletes or risks
 * queued events — it only stops the AUTOMATIC send; the manual sync button
 * (and any future online send) still replays them.
 */
export const OFFLINE_MANUAL_SYNC_KEY = 'hanaso.offlineManualSync.v1';

export function readOfflineManualSync(): boolean {
  try {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(OFFLINE_MANUAL_SYNC_KEY) === '1';
  } catch {
    return false;
  }
}

export function writeOfflineManualSync(value: boolean): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(OFFLINE_MANUAL_SYNC_KEY, value ? '1' : '0');
    }
  } catch {
    /* blocked storage — the server copy still persists */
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
