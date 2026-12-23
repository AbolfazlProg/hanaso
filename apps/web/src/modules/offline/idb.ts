/**
 * HANASO — IndexedDB for offline review + lessons (Phase-3 CP-2; OFFLINE-FIRST
 * CP-1, 2026-12-23).
 *
 * Dependency-free, promise-based, same-origin. Object stores:
 *  - `packs`   (key = `${learnerKey}:${filter}`) — the prepared decks;
 *  - `pending` (key = clientReviewId) — the queued review/walk operations;
 *  - `lessons` (key = href) — the prepared lesson metadata (OFFLINE-FIRST
 *    CP-1; the HTML itself lives in the Cache API `hanaso-lessons` cache,
 *    this store carries the honest local catalog: title, release, bytes).
 *
 * The pending queue survives a restart: a review accepted offline is never
 * lost because the browser was closed before the sync.
 *
 * v1 → v2 (OFFLINE-FIRST CP-1 — the account-isolation law):
 *  - `lessons` store added;
 *  - `packs` re-keyed `${learnerKey}:${filter}` (two accounts on one browser
 *    must never see each other's decks) — v1 records migrate under the
 *    `__legacy__` key;
 *  - `pending` records gain `learnerKey`; v1 records are stamped
 *    `__legacy__` and are NEVER auto-replayed after the upgrade (they
 *    predate per-account stamping — replaying them blind could mix users'
 *    data; the offline box offers the explicit «send to THIS account»
 *    action instead).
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
const DB_VERSION = 3;

export const PACK_STORE = 'packs';
export const PENDING_STORE = 'pending';
export const LESSON_STORE = 'lessons';
/** v3 (OFFLINE-FIRST CP-3): the durable home for the account marker —
 * localStorage is the sync fast path but can be lost on a hard browser
 * kill; IndexedDB commits survive. The marker self-heals from here. */
export const META_STORE = 'meta';

/** The learner stamp for records written before v2 (never auto-replayed). */
export const LEGACY_LEARNER_KEY = '__legacy__';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('indexeddb-unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (event: Event) => {
      const handle = req.result;
      const tx = req.transaction; // the version-change transaction
      const oldVersion = (event as IDBVersionChangeEvent).oldVersion;

      /* OFFLINE-FIRST CP-3 — the durable marker home. */
      if (!handle.objectStoreNames.contains(META_STORE)) {
        handle.createObjectStore(META_STORE, { keyPath: 'key' });
      }

      /* OFFLINE-FIRST CP-1 — the prepared-lesson catalog. */
      if (!handle.objectStoreNames.contains(LESSON_STORE)) {
        handle.createObjectStore(LESSON_STORE, { keyPath: 'href' });
      }

      if (oldVersion < 1) {
        /* Fresh database — the v2 shapes directly. */
        const packs = handle.createObjectStore(PACK_STORE, { keyPath: 'key' });
        packs.createIndex('by-learner', 'learnerKey');
        const pending = handle.createObjectStore(PENDING_STORE, { keyPath: 'id' });
        pending.createIndex('by-learner', 'learnerKey');
        return;
      }

      /* ---- v1 → v2 migration (both stores keep their data) ---- */
      if (handle.objectStoreNames.contains(PACK_STORE) && tx) {
        /* v1 packs were keyed by the bare `filter` — re-key every row under
         * the LEGACY learner so it survives but never mixes with a real
         * account's deck (the honest manual decision lives in the UI). */
        const oldStore = tx.objectStore(PACK_STORE);
        const all = oldStore.getAll();
        all.onsuccess = () => {
          const rows = all.result as Array<Record<string, unknown> & { filter: string }>;
          handle.deleteObjectStore(PACK_STORE);
          const next = handle.createObjectStore(PACK_STORE, { keyPath: 'key' });
          next.createIndex('by-learner', 'learnerKey');
          for (const row of rows) {
            next.put({ ...row, key: `${LEGACY_LEARNER_KEY}:${row.filter}`, learnerKey: LEGACY_LEARNER_KEY });
          }
        };
      }
      if (handle.objectStoreNames.contains(PENDING_STORE) && tx) {
        const store = tx.objectStore(PENDING_STORE);
        if (!store.indexNames.contains('by-learner')) store.createIndex('by-learner', 'learnerKey');
        const all = store.getAll();
        all.onsuccess = () => {
          for (const row of all.result as Array<Record<string, unknown> & { learnerKey?: string }>) {
            if (!row.learnerKey) store.put({ ...row, learnerKey: LEGACY_LEARNER_KEY });
          }
        };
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

export function idbPut(store: string, value: object): Promise<void> {
  return write(store, (s) => s.put(value));
}

export function idbGet<T>(store: string, key: string): Promise<T | null> {
  return read<T | undefined>(store, (s) => s.get(key)).then((v) => v ?? null);
}

export function idbGetAll<T>(store: string): Promise<T[]> {
  return read<T[]>(store, (s) => s.getAll());
}

export function idbGetAllByIndex<T>(store: string, index: string, value: string): Promise<T[]> {
  return read<T[]>(store, (s) => s.index(index).getAll(value));
}

export function idbGetByKey<T>(store: string, key: string): Promise<T | null> {
  return read<T | undefined>(store, (s) => s.get(key)).then((v) => v ?? null);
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
