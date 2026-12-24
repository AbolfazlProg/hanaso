/**
 * HANASO — the offline LEARNER SCOPE (OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * The offline stores are keyed by the learner who owns the data (the G3 law:
 * a shared browser never mixes two accounts' packs or queued events). The
 * scope is the opaque learner id — a NAMESPACE, never a credential: it holds
 * no session power, it cannot authenticate anything, and it already crosses
 * to the client inside every pack envelope. localStorage mirrors it so the
 * offline pages can scope their reads WITHOUT a server round-trip.
 *
 * Law: an explicit logout NEVER clears the scope's unsynced events (they stay
 * queued for their owner); the scope mirror itself may be overwritten by the
 * next login — the events keep their own embedded learnerId.
 */
export const LEARNER_SCOPE_KEY = 'hanaso.learnerId.v1';

export function readLearnerScope(): string | null {
  try {
    if (typeof window === 'undefined') return null;
    const value = window.localStorage.getItem(LEARNER_SCOPE_KEY);
    return typeof value === 'string' && value.length > 0 ? value : null;
  } catch {
    return null;
  }
}

export function writeLearnerScope(learnerId: string): void {
  try {
    if (typeof window !== 'undefined' && typeof learnerId === 'string' && learnerId.length > 0) {
      window.localStorage.setItem(LEARNER_SCOPE_KEY, learnerId);
      /* CP-4: the IDB meta mirror — the service worker's Background Sync
       * replay is NOT localStorage-reachable; the meta store is its only
       * view of the current learner (fire-and-forget, never blocking). */
      void import('./idb')
        .then(({ metaPut, META_CURRENT_LEARNER }) => metaPut(META_CURRENT_LEARNER, learnerId))
        .catch(() => undefined);
    }
  } catch {
    /* blocked storage — the scoped stores degrade to the legacy law */
  }
}

/**
 * The scope the offline store helpers use when a caller has none: the mirror
 * when present, else the legacy namespace (records from before v2 keep
 * today's semantics — replay under the current session, never deleted).
 */
export function fallbackScope(): string {
  return readLearnerScope() ?? 'legacy';
}
