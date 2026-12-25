/**
 * HANASO — the in-app notification DEDUPE (POST-RELEASE CP13, 2026-12-25).
 *
 * The owner's laws under test:
 *  - dedupe SURVIVES a refresh and a browser restart → the DAY scope lives
 *    in localStorage (shared, persistent); the SESSION scope lives in
 *    sessionStorage (per tab, survives reload, dies with the tab);
 *  - a notification NEVER duplicates across component re-mounts → claim is
 *    CHECK-AND-MARK in ONE call: the first caller wins, every later mount
 *    (same tab) reads the claim;
 *  - a notification NEVER duplicates across tabs → the claim is taken under
 *    the Web Locks API (`navigator.locks`) so two tabs emitting the same
 *    key are serialized exactly-once; browsers without Web Locks fall back
 *    to the synchronous shared-localStorage claim (the residual race is
 *    the microsecond window, narrowed further by the peer 'shown' ack);
 *  - a storage failure (private mode / quota / corruption) NEVER crashes
 *    the notifier — an in-memory twin keeps the per-tab law alive.
 *
 * Storage shapes (both versioned, pruned on read):
 *  - localStorage  `hanaso.notifDedup.v1`   = { days: { [key]: dayKey } }
 *  - sessionStorage `hanaso.notifSession.v1` = { [key]: true }
 */

export type DedupeScope = 'day' | 'session';

/** How long a day-scoped claim is honored (local day keys, string compare). */
const DAY_RETENTION = 14;

const DAY_STORE_KEY = 'hanaso.notifDedup.v1';
const SESSION_STORE_KEY = 'hanaso.notifSession.v1';

/** The in-memory twin — the always-working fallback + the read cache. */
const memoryDays = new Map<string, string>();
const memorySession = new Set<string>();

type MinimalStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function safeStorage(kind: 'local' | 'session'): MinimalStorage | null {
  try {
    if (typeof window === 'undefined') return null;
    const store = kind === 'local' ? window.localStorage : window.sessionStorage;
    if (!store) return null;
    // a quota-blocked storage throws on the probe write — treat as absent
    const probe = '__hanaso_notif_probe__';
    store.setItem(probe, '1');
    store.removeItem(probe);
    return store;
  } catch {
    return null;
  }
}

/** Drop claims older than the retention window (string compare on day keys). */
function pruneDays(days: Map<string, string>, todayKey: string): void {
  if (days.size === 0) return;
  const floor = shiftLocalDayKey(todayKey, -DAY_RETENTION);
  for (const [key, day] of days) {
    if (day < floor) days.delete(key);
  }
}

/** YYYY-MM-DD ± n days (local-day keys sort lexicographically). */
function shiftLocalDayKey(dayKey: string, delta: number): string {
  const [y, m, d] = dayKey.split('-').map(Number);
  if (!y || !m || !d) return dayKey;
  const ts = new Date(Date.UTC(y, m - 1, d) + delta * 86_400_000);
  return `${ts.getUTCFullYear()}-${String(ts.getUTCMonth() + 1).padStart(2, '0')}-${String(ts.getUTCDate()).padStart(2, '0')}`;
}

function readDayStore(): void {
  const store = safeStorage('local');
  if (!store) return;
  try {
    const raw = store.getItem(DAY_STORE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as { days?: Record<string, string> };
    if (parsed.days && typeof parsed.days === 'object') {
      for (const [key, day] of Object.entries(parsed.days)) {
        if (typeof day === 'string') memoryDays.set(key, day);
      }
    }
  } catch {
    /* corruption — start from the empty twin, never crash */
  }
}

function writeDayStore(todayKey: string): void {
  const store = safeStorage('local');
  if (!store) return;
  pruneDays(memoryDays, todayKey);
  try {
    store.setItem(DAY_STORE_KEY, JSON.stringify({ days: Object.fromEntries(memoryDays) }));
  } catch {
    /* blocked storage — the in-memory twin keeps this tab honest */
  }
}

function readSessionStore(): void {
  const store = safeStorage('session');
  if (!store) return;
  try {
    const raw = store.getItem(SESSION_STORE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    /* the stored shape is a { [key]: true } map — every truthy string key
     * is a claim (old/foreign shapes simply contribute nothing) */
    for (const key of Object.keys(parsed)) {
      if (typeof key === 'string' && key) memorySession.add(key);
    }
  } catch {
    /* corruption — start empty */
  }
}

function writeSessionStore(): void {
  const store = safeStorage('session');
  if (!store) return;
  try {
    const map: Record<string, true> = {};
    for (const key of memorySession) map[key] = true;
    store.setItem(SESSION_STORE_KEY, JSON.stringify(map));
  } catch {
    /* blocked — in-memory keeps this tab honest */
  }
}

/** The storage events every open surface should listen to (one source). */
export const NOTIF_DEDUPE_EVENT = 'hanaso:notif-dedup';

/**
 * Check AND claim in ONE call (the mount-loop law): true = THIS caller owns
 * the display; false = someone (this tab, a re-mount, or a peer tab) already
 * showed it. Synchronous — safe to call from render-adjacent code paths.
 */
export function claimNotification(key: string, scope: DedupeScope, dayKey: string): boolean {
  if (scope === 'session') {
    if (memorySession.size === 0) readSessionStore();
    if (memorySession.has(key)) return false;
    memorySession.add(key);
    writeSessionStore();
    return true;
  }
  if (memoryDays.size === 0) readDayStore();
  const claimedDay = memoryDays.get(key);
  if (claimedDay === dayKey) return false;
  memoryDays.set(key, dayKey);
  writeDayStore(dayKey);
  return true;
}

/** Read-only — is this key claimed for the given scope/day (never marks). */
export function isNotificationClaimed(key: string, scope: DedupeScope, dayKey: string): boolean {
  if (scope === 'session') {
    if (memorySession.size === 0) readSessionStore();
    return memorySession.has(key);
  }
  if (memoryDays.size === 0) readDayStore();
  return memoryDays.get(key) === dayKey;
}

/**
 * A PEER tab displayed this key (the BroadcastChannel/storage 'shown' ack) —
 * mark it WITHOUT claiming. Idempotent, never throws.
 */
export function markNotificationShownByPeer(key: string, scope: DedupeScope, dayKey: string): void {
  if (scope === 'session') {
    /* session scope is per-tab by definition — a peer's session is its own */
    return;
  }
  if (memoryDays.size === 0) readDayStore();
  const claimedDay = memoryDays.get(key);
  if (claimedDay === dayKey) return;
  memoryDays.set(key, dayKey);
  writeDayStore(dayKey);
}

/* -------------------------------------------------- the cross-tab mutex */

type LockManagerLike = {
  request: (name: string, callback: () => Promise<void>) => Promise<void>;
};

function lockManager(): LockManagerLike | null {
  try {
    if (typeof navigator === 'undefined') return null;
    const locks = (navigator as { locks?: LockManagerLike }).locks;
    return locks && typeof locks.request === 'function' ? locks : null;
  } catch {
    return null;
  }
}

/**
 * Run `work` under the cross-tab lock named `key` when Web Locks exist
 * (exactly-once across tabs); run it immediately otherwise (the shared
 * localStorage claim still serializes everything but the microsecond
 * window). `work` returning false releases without claiming — callers
 * claim inside.
 */
export async function withClaimLock(key: string, work: () => boolean | Promise<boolean>): Promise<boolean> {
  const locks = lockManager();
  if (!locks) return work();
  let outcome = false;
  try {
    await locks.request(`hanaso:notif:${key}`, async () => {
      outcome = await work();
    });
  } catch {
    /* the lock layer failed (rare) — fall through to the plain claim so a
     * notification is never LOST, only possibly duplicated */
    outcome = await work();
  }
  return outcome;
}

/** Test seam — wipe every store and mirror. NEVER called by product code. */
export function resetDedupeForTests(): void {
  memoryDays.clear();
  memorySession.clear();
  try {
    if (typeof window !== 'undefined') {
      window.localStorage?.removeItem(DAY_STORE_KEY);
      window.sessionStorage?.removeItem(SESSION_STORE_KEY);
    }
  } catch {
    /* nothing to wipe */
  }
}

/**
 * Test seam — clear ONLY the in-memory mirror, keeping the persistent
 * stores: the exact simulation of a page REFRESH / browser RESTART (the
 * module instance is new, the storage survived — the claim must hold).
 */
export function resetDedupeMirrorForTests(): void {
  memoryDays.clear();
  memorySession.clear();
}
