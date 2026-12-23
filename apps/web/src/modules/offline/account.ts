/**
 * HANASO — the offline account marker (OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * The law (the owner's account-preservation rules):
 *  - a learner who signed in ONLINE keeps access to THIS account's local data
 *    while offline — through a MINIMAL, NON-SENSITIVE local marker only:
 *    { userId, displayName, username, localId, savedAt }. No passwords, no
 *    session tokens, no secrets — ever (the session cookie is httpOnly and
 *    stays server-side; this marker NEVER authenticates anything);
 *  - the marker is the scoping key for the offline stores: packs, pending
 *    ops and lesson records carry a `learnerKey` derived from it, so two
 *    accounts sharing one browser can never read or replay each other's
 *    data;
 *  - an offline surface may show the marker's name, but never claims the
 *    SESSION is verified offline (the copy says «دادهٔ محلی حساب …»);
 *  - explicit logout keeps unsynced events: the events stay keyed to the
 *    account (they replay when that account signs back in on this browser);
 *    only the marker itself is cleared, and only after the pending queue for
 *    THAT account is empty (or the logout flow warns first — see CP3).
 *
 * learnerKey resolution (one truth, used by every offline store):
 *  - signed in (marker present):        `user:<userId>`
 *  - not signed in (this browser):      `local:<browser-local id>`
 * The sync gate ALSO accepts the marker's `local:<localId>` when signed in —
 * the guest→account upgrade path (the browser's own pre-signup reviews
 * belong to the account that absorbed this browser's guest learner).
 */
import { getOrCreateLearnerId } from '@/lib/learner/identity';
import { idbGetByKey, idbPut, META_STORE } from './idb';

export interface OfflineAccountMarker {
  userId: string;
  displayName: string | null;
  username: string | null;
  /** The browser-local id captured at marker-write time (the guest→account
   * upgrade path: pre-signup local events replay under the account). */
  localId: string | null;
  savedAt: number;
}

const MARKER_KEY = 'hanaso.offlineAccount.v1';

export function readOfflineAccount(): OfflineAccountMarker | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(MARKER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OfflineAccountMarker>;
    if (typeof parsed.userId !== 'string' || parsed.userId.length === 0) return null;
    return {
      userId: parsed.userId,
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : null,
      username: typeof parsed.username === 'string' ? parsed.username : null,
      localId: typeof parsed.localId === 'string' ? parsed.localId : null,
      savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : 0,
    };
  } catch {
    return null; // blocked storage / corrupt marker — anonymous offline
  }
}

export function saveOfflineAccount(input: Omit<OfflineAccountMarker, 'localId' | 'savedAt'>): void {
  try {
    if (typeof window === 'undefined') return;
    const marker: OfflineAccountMarker = {
      ...input,
      localId: getOrCreateLearnerId(),
      savedAt: Date.now(),
    };
    window.localStorage.setItem(MARKER_KEY, JSON.stringify(marker));
    /* OFFLINE-FIRST CP-3 — the DURABLE home: a hard browser kill can lose
     * the un-flushed localStorage; the IndexedDB commit survives and the
     * marker self-heals from it (restoreAccountMarkerIfNeeded). */
    void idbPut(META_STORE, { key: 'account', marker }).catch(() => undefined);
  } catch {
    /* blocked storage — offline identity simply stays unknown */
  }
}

export function clearOfflineAccount(): void {
  try {
    if (typeof window !== 'undefined') window.localStorage.removeItem(MARKER_KEY);
  } catch {
    /* nothing to clear */
  }
  /* the durable copy goes too (an explicit sign-out is a real decision) */
  void idbDeleteMeta().catch(() => undefined);
}

async function idbDeleteMeta(): Promise<void> {
  const { idbDelete } = await import('./idb');
  await idbDelete(META_STORE, 'account');
}

/** The display name for offline surfaces (name → username → «حساب من»). */
export function offlineAccountName(): string | null {
  const marker = readOfflineAccount();
  if (!marker) return null;
  return marker.displayName || marker.username || null;
}

/**
 * The learner scoping key — every offline record is written and read under
 * it (packs, pending ops, lesson metadata). Signed in → the account id;
 * otherwise the browser-local id.
 */
export function resolveLearnerKey(): string {
  const marker = readOfflineAccount();
  if (marker) return `user:${marker.userId}`;
  const local = getOrCreateLearnerId();
  return `local:${local ?? 'anonymous'}`;
}

/**
 * The SET of learnerKeys whose pending ops may replay for the current
 * identity: the current key + (when signed in) this browser's pre-signup
 * local key (the guest→account upgrade path). Any OTHER account's ops never
 * auto-replay — they stay queued and are surfaced for an explicit decision.
 */
export function replayableLearnerKeys(): string[] {
  const marker = readOfflineAccount();
  const current = resolveLearnerKey();
  if (!marker || !marker.localId) return [current];
  const upgradeKey = `local:${marker.localId}`;
  return current === upgradeKey ? [current] : [current, upgradeKey];
}

/* ------------------------------------------------ the shared marker check */

let inFlightCheck: Promise<void> | null = null;
let restoreInFlight: Promise<void> | null = null;

/**
 * OFFLINE-FIRST CP-3 — the self-heal: when localStorage lost the marker (a
 * hard browser kill skips its flush), restore it from the DURABLE IndexedDB
 * copy and write it back to localStorage. Single-flight; never throws; runs
 * OFFLINE too (the durable copy is local). Every async READ path
 * (list/sync/prepare) awaits this before resolving a learnerKey.
 */
export function restoreAccountMarkerIfNeeded(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  restoreInFlight ??= (async () => {
    try {
      if (window.localStorage.getItem(MARKER_KEY) !== null) return; // the fast path is alive
      const row = await idbGetByKey<{ key: string; marker: OfflineAccountMarker }>(META_STORE, 'account');
      if (!row?.marker?.userId) return;
      window.localStorage.setItem(MARKER_KEY, JSON.stringify(row.marker));
    } catch {
      /* storage unavailable — the honest degraded state (anonymous offline) */
    } finally {
      setTimeout(() => {
        restoreInFlight = null;
      }, 0);
    }
  })();
  return restoreInFlight;
}

/** The marker check never blocks its caller longer than this (a stalled
 * connection must not stall the offline prepare). */
const MARKER_CHECK_TIMEOUT_MS = 3000;

/**
 * The ONE account-marker check, single-flight (the auto engine and the
 * account-sync component share it — one fetch per navigation burst, never
 * two). Resolves AFTER the marker reflects the server's answer, so anything
 * that stamps data with `resolveLearnerKey()` afterwards sees the post-login
 * identity (the login-navigation race: prepare-before-marker would stamp the
 * guest key on an account's lesson rows).
 * Never throws; offline/outage/timeout keeps the existing marker — the
 * caller proceeds with the identity it has (honest, never blocked).
 */
export function ensureAccountMarkerChecked(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  inFlightCheck ??= (async () => {
    const work = (async () => {
      /* the durable restore FIRST — it works offline (a crash-lost marker
       * must not orphan the account's offline rows). */
      await restoreAccountMarkerIfNeeded().catch(() => undefined);
      try {
        if (!navigator.onLine) return;
        const res = await fetch('/api/auth/status', { cache: 'no-store' });
        if (!res.ok) return; // server error — keep the existing marker
        const json = (await res.json()) as {
          ok: boolean;
          data?: {
            authenticated?: boolean;
            user?: { id: string; displayName: string | null; username: string | null } | null;
          };
        };
        if (!json.ok || !json.data) return;
        const user = json.data.user;
        if (json.data.authenticated && user) {
          saveOfflineAccount({ userId: user.id, displayName: user.displayName, username: user.username });
        } else if (json.data.authenticated === false) {
          clearOfflineAccount();
        }
      } catch {
        /* offline mid-check — keep the existing marker */
      }
    })();
    await Promise.race([
      work,
      new Promise<void>((resolve) => {
        setTimeout(resolve, MARKER_CHECK_TIMEOUT_MS);
      }),
    ]).finally(() => {
      /* Same-burst callers already hold this flight; after it settles, the
       * next call (a fresh navigation) starts a fresh check. */
      inFlightCheck = null;
    });
  })();
  return inFlightCheck;
}
