/**
 * HANASO — IndexedDB for offline learning (Phase-3 CP-2; CP3/CP4 v2).
 *
 * Dependency-free, promise-based, same-origin. Three object stores:
 *  - `packs`        (key = filter) — the prepared review decks;
 *  - `pending`      (key = clientReviewId / clientEventId) — the queued
 *                    review + station operations;
 *  - `stationPacks` (key = chapter — CP3 v2) — the prepared chapter packs.
 * The pending queue survives a restart: an operation accepted offline is
 * never lost because the browser was closed before the sync (the service
 * worker replays it on Background Sync even with every page closed).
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
const DB_VERSION = 2;

export const PACK_STORE = 'packs';
export const PENDING_STORE = 'pending';
export const STATION_PACK_STORE = 'stationPacks';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('indexeddb-unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const handle = req.result;
      if (!handle.objectStoreNames.contains(PACK_STORE)) handle.createObjectStore(PACK_STORE, { keyPath: 'filter' });
      if (!handle.objectStoreNames.contains(PENDING_STORE)) handle.createObjectStore(PENDING_STORE, { keyPath: 'id' });
      /* CP3 (v2): the prepared chapter (station) packs — key = chapter slug */
      if (!handle.objectStoreNames.contains(STATION_PACK_STORE))
        handle.createObjectStore(STATION_PACK_STORE, { keyPath: 'chapter' });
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

export function idbPut<T extends { filter: string } | { id: string } | { chapter: string }>(
  store: string,
  value: T,
): Promise<void> {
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
