/**
 * HANASO — the SYNC SCHEDULER (UX/OFFLINE/PERF/REVIEW CP-4, 2026-12-24).
 *
 * The three triggers the order demands, ONE architecture:
 *  1. BACKGROUND SYNC (where supported): every enqueue registers the
 *     `hanaso-sync` tag — the browser fires it when the network returns EVEN
 *     WITH EVERY PAGE CLOSED (the SW-side replay owns that path; the page
 *     replays when open — both send the SAME idempotent keys, so a concurrent
 *     double replay can never double-record).
 *  2. FOREGROUND BACKOFF: a sync pass that still has failures while «online»
 *     arms the retry ladder 15s → 30s → 60s → 120s → 300s → 600s → 900s
 *     (15-minute cap). A FULL success resets the ladder to the first step.
 *  3. VISIBILITY/FOCUS: a long-lived tab retries the moment the learner
 *     comes back to it (throttled ≥30s between attempts — never a hammer).
 *
 * Plus the honest status vocabulary — ONE derivation law for every surface
 * (the review box, the Home offline card, the offline pages):
 *  offline → sync will run when the network returns (never an error);
 *  syncing  → a pass is running right now;
 *  error    → the last pass FAILED while online (server-side trouble);
 *  pending  → queued events waiting for the first pass;
 *  synced   → everything registered on the server.
 */
export const SYNC_BACKOFF_TAG = 'hanaso-sync';

/** The retry ladder (seconds). The final step is the cap — it repeats. */
export const SYNC_BACKOFF_STEPS_S = [15, 30, 60, 120, 300, 600, 900] as const;

/** The minimum gap between visibility-triggered attempts (seconds). */
const VISIBILITY_THROTTLE_S = 30;

/* ------------------------------------------------- background sync (trigger 1) */

/**
 * Register the Background Sync tag — guarded, best-effort, never blocking:
 * unsupported browsers (Safari/Firefox) simply fall through to the
 * foreground triggers. Called on every enqueue (a re-registration is a
 * no-op per the spec — it merely keeps the tag pending while events exist).
 */
export async function registerBackgroundSync(): Promise<void> {
  try {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    const registration = (await navigator.serviceWorker.ready) as ServiceWorkerRegistration & {
      sync?: { register: (tag: string) => Promise<void> };
    };
    await registration.sync?.register(SYNC_BACKOFF_TAG);
  } catch {
    /* the permission/policy refused — the foreground triggers own the retry */
  }
}

/**
 * The enqueue hook — reviews + walk events call this after every successful
 * enqueue (fire-and-forget; a failed registration never fails the enqueue).
 */
export function notifySyncEnqueued(): void {
  void registerBackgroundSync();
}

/* -------------------------------------------------- foreground backoff (trigger 2) */

let backoffTimer: ReturnType<typeof setTimeout> | null = null;
let backoffStep = 0;

/** Arm the next retry after a failed pass (steps ladder; the cap repeats). */
export function armSyncBackoff(retry: () => void): void {
  clearSyncBackoff();
  const stepS = SYNC_BACKOFF_STEPS_S[Math.min(backoffStep, SYNC_BACKOFF_STEPS_S.length - 1)]!;
  backoffStep = Math.min(backoffStep + 1, SYNC_BACKOFF_STEPS_S.length - 1);
  backoffTimer = setTimeout(() => {
    backoffTimer = null;
    retry();
  }, stepS * 1000);
}

/** A full success — the ladder resets to the first step. */
export function clearSyncBackoff(): void {
  if (backoffTimer !== null) {
    clearTimeout(backoffTimer);
    backoffTimer = null;
  }
  backoffStep = 0;
}

/** Test hook: the current ladder position (0 = fresh). */
export function syncBackoffStep(): number {
  return backoffStep;
}

/* --------------------------------------------------- visibility/focus (trigger 3) */

/**
 * Wire the visibility/focus retry — returns the unwire function. The retry is
 * THROTTLED (never more than once per 30s) and only fires when there is
 * something to do (the caller's own pending check runs inside `retry`).
 */
export function wireVisibilityRetry(retry: () => void): () => void {
  let lastAttempt = 0;
  const attempt = () => {
    const now = Date.now();
    if (now - lastAttempt < VISIBILITY_THROTTLE_S * 1000) return;
    lastAttempt = now;
    retry();
  };
  const onVisibility = () => {
    if (document.visibilityState === 'visible') attempt();
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('focus', attempt);
  return () => {
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('focus', attempt);
  };
}

/* ------------------------------------------------- the honest status vocabulary */

export type SyncState = 'offline' | 'pending' | 'syncing' | 'synced' | 'error';

/**
 * ONE derivation law for every sync surface (the order's four visible
 * states + the honest offline axis):
 *  - offline + queued → `offline` (waiting for the network, NOT an error);
 *  - a running pass → `syncing`;
 *  - the last pass failed while online → `error`;
 *  - queued events, no pass yet → `pending`;
 *  - nothing queued → `synced`.
 */
export function syncStateOf(input: {
  online: boolean;
  pending: number;
  syncing: boolean;
  lastError: string | null;
}): SyncState {
  if (input.syncing) return 'syncing';
  if (input.pending <= 0) return 'synced';
  if (!input.online) return 'offline';
  return input.lastError ? 'error' : 'pending';
}
