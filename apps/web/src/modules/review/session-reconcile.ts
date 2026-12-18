/**
 * HANASO — REVIEW SESSION RECONCILE (owner mission «رفع ریشه‌ای Review» §۴,
 * 2026-12-08): the pure merge between a PINNED session snapshot and the
 * SCHEDULER's live due queue.
 *
 * The old behavior (ensureSession returning the pinned snapshot verbatim while
 * `position < queue.length`) permanently trapped newly-due cards behind a
 * stale array and let the «کارت X از Y» counter drift from the real queue.
 * This module is the root fix's pure core:
 *
 *   1. the CURRENT card is preserved when it is still validly due (refresh,
 *      exit-and-return, and a day passing never consume it);
 *   2. entries already GRADED this session (before the pointer) re-enter
 *      exactly when the scheduler's fresh due set contains them again
 *      (minute-step learning cards — the intraday rule); membership in
 *      `fresh` IS the re-due signal (fresh is the full due≤now set);
 *   3. entries still ahead of the pointer are kept only if still due, and are
 *      RE-ORDERED by the scheduler's real priority (due instant → focus →
 *      learning-state) — never by the old array order;
 *   4. newly-due entries join the tail by the same priority order — nothing
 *      stays trapped behind an old snapshot;
 *   5. the merge is a pure function of (pinned, fresh) → running it twice
 *      (double render, retried request) is idempotent;
 *   6. no duplicate (id, facet) pair ever survives in one queue — the same
 *      facet of one item cannot be served twice in a session.
 *
 * Generic over the entry identity: callers supply `keyOf` (kana
 * `${kanaId}\u0000dimension`, vocab `${wordId}\u0000facet`, mixed kind-tagged) and a
 * comparator that encodes the REAL scheduler priority. No IO here.
 */

export interface ReconcileEntry {
  /** Stable identity within one session (id + facet/dimension/kind). */
  key: string;
  /** Absolute due instant (ISO) — the scheduler's primary order. */
  dueAt: string;
  /** Weakness-locked entry (focus) — secondary order. */
  isFocus?: boolean;
  /** FSRS card state 0=New 1=Learning 2=Review 3=Relearning. */
  state?: number;
  /** ADAPTIVE-SCHEDULER (Issue #251): the caller's OWN total-order key
   *  (e.g. the vocab scheduler's [band, rank]). Present ⇒ it REPLACES
   *  schedulerPriority for this entry — the pinned session reconciles in
   *  the SCHEDULER's order, never a parallel priority. */
  order?: number[];
}

export interface ReconcilePinnedQueue {
  queue: string[]; // entry keys in the pinned order
  position: number; // index of the CURRENT card
  revealed?: boolean;
}

export interface ReconcileResult {
  /** The merged queue keys (current first at `position`, scheduler order after). */
  queue: string[];
  /** The pointer's new index (current card preserved ⇒ same semantics). */
  position: number;
  /** true when the pinned current card survived (reveal state may persist). */
  currentPreserved: boolean;
  /** What changed vs the pinned snapshot (observability/tests). */
  added: string[];
  dropped: string[];
}

/** The scheduler's priority for one entry: due instant, then focus, then
 *  learning-state (minute-step learning/relearning beats plain review at the
 *  same due instant; New trails both). Pure + total. */
export function schedulerPriority(e: ReconcileEntry): number[] {
  return [Date.parse(e.dueAt), e.isFocus ? 0 : 1, e.state === 1 || e.state === 3 ? 0 : 1];
}

/**
 * Merge the pinned session with the fresh due set.
 *
 * @param pinned the stored session (queue keys + pointer). position may sit
 *        at queue.length (finished session) — treated as "no current card".
 * @param fresh the scheduler's CURRENT due entries (due ≤ now), full set.
 * @param priorityOf the comparator key per entry — defaults to
 *        schedulerPriority (kana/legacy); the vocab scheduler passes its own
 *        [band, rank] total order so the merged tail runs in THE scheduler's
 *        order (Issue #251 — never a parallel priority).
 */
export function reconcileQueue(
  pinned: ReconcilePinnedQueue,
  fresh: ReconcileEntry[],
  priorityOf: (e: ReconcileEntry) => number[] = schedulerPriority,
): ReconcileResult {
  const freshByKey = new Map(fresh.map((e) => [e.key, e]));

  // dedupe the pinned queue defensively (a corrupted double-entry must never
  // split the pointer semantics) — first occurrence wins
  const seen = new Set<string>();
  const pinnedQueue = pinned.queue.filter((k) => (seen.has(k) ? false : (seen.add(k), true)));
  const position = Math.min(Math.max(pinned.position, 0), pinnedQueue.length);

  const currentKey = position < pinnedQueue.length ? pinnedQueue[position]! : null;
  const currentPreserved = currentKey !== null && freshByKey.has(currentKey);

  // (3) ahead-of-pointer: keep only still-due entries
  const aheadKeys = pinnedQueue.slice(position + (currentPreserved ? 1 : 0)).filter((k) => freshByKey.has(k));

  const keepSet = new Set<string>([...(currentPreserved && currentKey ? [currentKey] : []), ...aheadKeys]);

  // (2)+(4) newly-due = fresh entries not already kept — a graded entry whose
  // key shows up in `fresh` IS re-due'd (membership is the signal) and rejoins
  // the tail; one absent from `fresh` stays retired.
  const added = fresh.map((e) => e.key).filter((k) => !keepSet.has(k));

  // (3)+(4) the tail runs in the SCHEDULER's order, not the old array order
  const tail = [...aheadKeys, ...added].map((k) => freshByKey.get(k) ?? { key: k, dueAt: '' });
  tail.sort((a, b) => {
    const pa = a.order ?? priorityOf(a);
    const pb = b.order ?? priorityOf(b);
    for (let i = 0; i < pa.length; i += 1) {
      if (pa[i] !== pb[i]) return pa[i]! - pb[i]!;
    }
    return a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
  });

  const queue = [...(currentPreserved && currentKey ? [currentKey] : []), ...tail.map((e) => e.key)];
  const position2 = currentPreserved ? 0 : Math.min(0, queue.length);

  return {
    queue,
    position: position2,
    currentPreserved,
    added,
    dropped: pinnedQueue.filter((k) => !queue.includes(k)),
  };
}

/* ---------------------------------------------------------------- invariants */

/** Test/production guard: no duplicate keys, pointer inside [0, len]. */
export function assertReconcileInvariants(r: ReconcileResult): void {
  const set = new Set(r.queue);
  if (set.size !== r.queue.length) throw new Error('reconcile: duplicate keys in merged queue');
  if (r.position < 0 || r.position > r.queue.length) throw new Error('reconcile: pointer out of range');
  if (r.currentPreserved && r.queue[r.position] === undefined) {
    throw new Error('reconcile: current preserved but pointer points nowhere');
  }
}
