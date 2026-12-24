/**
 * HANASO — IndexedDB for offline review + lessons + walk events (Phase-3
 * CP-2; OFFLINE-FIRST CP-1: v2 — learner scoping; CP-3: v3 — walk events).
 *
 * Dependency-free, promise-based, same-origin. Object stores:
 *  - `packs`   (key = `${learnerId}:${filter}`) — the prepared review decks;
 *  - `pending` (key = `${learnerId}:${clientReviewId}`) — the queued review
 *    operations (the record keeps its own `id` = clientReviewId untouched —
 *    the replay's idempotency key);
 *  - `lessons` (key = `${learnerId}:${chapter}/${station}`) — the offline
 *    lesson packs (CP-1);
 *  - `walks`   (key = `${learnerId}:${clientWalkEventId}`) — the queued
 *    LESSON walk events (CP-3: offline enter/progress anchors + the walk
 *    completion — replayed through the same /api/curriculum/station
 *    contract with semantic idempotency).
 *
 * THE v2 LAW (the cross-user gap G3): every record is keyed by the learner it
 * belongs to, so a shared browser never mixes two accounts' packs or events.
 * The v1 → v2 migration REKEYS existing records under the `legacy` scope
 * instead of deleting them — an unsynced event is NEVER dropped by a schema
 * change; legacy pending ops keep today's replay semantics (they replay under
 * the current session), new ops replay only under their own learner.
 *
 * THE v3 LAW (upgrade safety, found while adding `walks`): the v1→v2 rekey is
 * gated on `event.oldVersion < 2` — a store EXISTING is no longer proof of
 * being v1-shaped (an already-scoped v2 store would have been re-keyed to
 * `legacy` on every future upgrade). v3 adds the `walks` store additively;
 * no existing record moves on any upgrade path.
 *
 * The pending queue survives a restart: a review accepted offline is never
 * lost because the browser was closed before the sync.
 *
 * SSR-safe by refusal: every helper throws `indexeddb-unavailable` when
 * called outside a browser (the callers degrade honestly — they never fake a
 * successful save).
 *
 * Transaction law: a request is created synchronously inside the transaction
 * and the write helpers resolve on `tx.oncomplete` — an awaited async chain
 * inside an IDB transaction would auto-commit it (TransactionInactiveError).
 */

const DB_NAME = 'hanaso-offline';
const DB_VERSION = 4;

export const PACK_STORE = 'packs';
export const PENDING_STORE = 'pending';
export const LESSON_STORE = 'lessons';
export const WALK_STORE = 'walks';
/**
 * CP-4 (v4): the small `meta` store — worker-readable session facts the
 * service worker's Background Sync replay needs (localStorage is NOT
 * worker-reachable). Additive: no existing record moves.
 */
export const META_STORE = 'meta';

/** The scope pre-v2 records migrate under (never deleted; replay law kept). */
export const LEGACY_SCOPE = 'legacy';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('indexeddb-unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (event: IDBVersionChangeEvent) => {
      const handle = req.result;
      const tx = req.transaction;
      if (!tx) return;
      const oldVersion = event.oldVersion ?? 0;

      /* v4 — the meta store (CP-4: the worker-side BG-sync replay's learner
       * scope mirror). Additive; the v3 law pattern continues. */
      if (!handle.objectStoreNames.contains(META_STORE)) {
        handle.createObjectStore(META_STORE, { keyPath: 'key' });
      }

      /* v3 — the walk-event queue (additive; no existing record moves). */
      if (!handle.objectStoreNames.contains(WALK_STORE)) {
        handle.createObjectStore(WALK_STORE, { keyPath: 'key' });
      }
      if (!handle.objectStoreNames.contains(LESSON_STORE)) {
        handle.createObjectStore(LESSON_STORE, { keyPath: 'key' });
      }

      /* v1 → v2 — rekey packs/pending under the legacy scope (records are
       * PRESERVED, never dropped). GATED on oldVersion < 2 (the v3 law): an
       * existing store is only v1-shaped when the DB itself predates v2 — a
       * v2+ store is already learner-scoped and must never be re-keyed.
       * getAll answers asynchronously — the delete/recreate/re-put rides its
       * success callback INSIDE the still active versionchange transaction
       * (the standard upgrade pattern). */
      const needsV2Rekey = oldVersion < 2;
      if (needsV2Rekey && handle.objectStoreNames.contains(PACK_STORE)) {
        const allReq = tx.objectStore(PACK_STORE).getAll();
        allReq.onsuccess = () => {
          handle.deleteObjectStore(PACK_STORE);
          const store = handle.createObjectStore(PACK_STORE, { keyPath: 'key' });
          for (const p of allReq.result as Record<string, unknown>[]) {
            void store.put({
              ...p,
              key: `${LEGACY_SCOPE}:${String(p.filter ?? 'unknown')}`,
              learnerId: LEGACY_SCOPE,
            });
          }
        };
      } else if (!handle.objectStoreNames.contains(PACK_STORE)) {
        handle.createObjectStore(PACK_STORE, { keyPath: 'key' });
      }
      if (needsV2Rekey && handle.objectStoreNames.contains(PENDING_STORE)) {
        const allReq = tx.objectStore(PENDING_STORE).getAll();
        allReq.onsuccess = () => {
          handle.deleteObjectStore(PENDING_STORE);
          const store = handle.createObjectStore(PENDING_STORE, { keyPath: 'key' });
          for (const p of allReq.result as Record<string, unknown>[]) {
            void store.put({
              ...p,
              key: `${LEGACY_SCOPE}:${String(p.id ?? 'unknown')}`,
              learnerId: LEGACY_SCOPE,
            });
          }
        };
      } else if (!handle.objectStoreNames.contains(PENDING_STORE)) {
        handle.createObjectStore(PENDING_STORE, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('indexeddb-open-failed'));
    req.onblocked = () => reject(new Error('indexeddb-blocked'));
  });
}

let dbPromise: Promise<IDBDatabase> | null = null;

function db(): Promise<IDBDatabase> {
  dbPromise ??= openDb().catch((err: unknown) => {
    dbPromise = null; // retryable
    throw err;
  });
  return dbPromise;
}

async function write<T>(storeName: string, makeRequest: (store: IDBObjectStore) => IDBRequest<T>): Promise<void> {
  const handle = await db();
  return new Promise<void>((resolve, reject) => {
    const tx = handle.transaction(storeName, 'readwrite');
    const req = makeRequest(tx.objectStore(storeName));
    req.onerror = () => reject(req.error ?? new Error('indexeddb-request-failed'));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('indexeddb-transaction-failed'));
    tx.onabort = () => reject(tx.error ?? new Error('indexeddb-transaction-aborted'));
  });
}

async function read<T>(storeName: string, makeRequest: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const handle = await db();
  return new Promise<T>((resolve, reject) => {
    const tx = handle.transaction(storeName, 'readonly');
    const req = makeRequest(tx.objectStore(storeName));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('indexeddb-request-failed'));
    tx.onerror = () => reject(tx.error ?? new Error('indexeddb-transaction-failed'));
  });
}

/** A v2 record: keyed by the owning learner's scope. */
export interface ScopedRecord {
  key: string;
  learnerId: string;
}

export function scopedKey(learnerId: string, id: string): string {
  return `${learnerId}:${id}`;
}

export function idbPut<T extends ScopedRecord>(store: string, value: T): Promise<void> {
  return write(store, (s) => s.put(value));
}

export function idbGet<T>(store: string, key: string): Promise<T | null> {
  return read<T | undefined>(store, (s) => s.get(key)).then((v) => v ?? null);
}

export function idbGetAll<T>(store: string): Promise<T[]> {
  return read<T[]>(store, (s) => s.getAll());
}

export function idbDelete(store: string, key: string): Promise<void> {
  return write(store, (s) => s.delete(key));
}

export function idbClear(store: string): Promise<void> {
  return write(store, (s) => s.clear());
}

export function idbCount(store: string): Promise<number> {
  return read<number>(store, (s) => s.count());
}

/** Test/dev helper — closes the singleton so a fresh open can run. */
export async function idbClose(): Promise<void> {
  if (dbPromise) {
    const handle = await dbPromise.catch(() => null);
    handle?.close();
    dbPromise = null;
  }
}

/** Test/dev helper — a scope-prefixed range over one store (IDBKeyRange). */
export async function idbGetAllByScope<T>(store: string, learnerId: string): Promise<T[]> {
  const all = await idbGetAll<T & ScopedRecord>(store);
  return all.filter((r) => r.learnerId === learnerId);
}

/** Test/dev helper — the raw record for an exact scoped key. */
export async function idbGetScoped<T>(store: string, learnerId: string, id: string): Promise<T | null> {
  return idbGet<T & ScopedRecord>(store, scopedKey(learnerId, id)).then((v) => (v as T | null) ?? null);
}

/* ------------------------------------------------------- the meta store (CP-4) */

export interface MetaRecord {
  key: string;
  value: string;
}

/** Write one meta fact (a plain keyed record — no learner scoping). */
export function metaPut(key: string, value: string): Promise<void> {
  return write(META_STORE, (s) => s.put({ key, value } satisfies MetaRecord));
}

/** Read one meta fact (null when absent or IDB unavailable). */
export async function metaGet(key: string): Promise<string | null> {
  try {
    const record = await idbGet<MetaRecord>(META_STORE, key);
    return record?.value ?? null;
  } catch {
    return null;
  }
}

/** The meta key holding the CURRENT learner scope (the BG-sync worker twin
 * of learner-scope's localStorage mirror). */
export const META_CURRENT_LEARNER = 'current-learner';
