/**
 * HANASO — offline pack + pending review queue (Phase-3 CP-2).
 *
 * The pack is a snapshot of the SAME session view; the pending queue is the
 * replay log. Sync replays each operation verbatim (same endpoint, same body,
 * same clientReviewId) — the server's idempotency law makes a retry a no-op,
 * and the server's FSRS stays the single final scheduler (multi-device
 * conflicts resolve server-side, never by a local merge).
 */
import { idbClear, idbCount, idbDelete, idbGet, idbGetAll, idbPut, PACK_STORE, PENDING_STORE } from './idb';
import type { OfflineReviewPack, PendingReviewOp, ReviewFilter, SyncResult, SyncStatus } from './types';

const listeners = new Set<(status: SyncStatus) => void>();
let status: SyncStatus = { pending: 0, syncing: false, lastError: null, lastSyncAt: null };

export function getSyncStatus(): SyncStatus {
  return status;
}

export function subscribeSyncStatus(listener: (status: SyncStatus) => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function update(patch: Partial<SyncStatus>): void {
  status = { ...status, ...patch };
  listeners.forEach((l) => l(status));
}

/** Re-read the pending count from the DB (the UI's honest number). */
export async function refreshPendingCount(): Promise<number> {
  try {
    const count = await idbCount(PENDING_STORE);
    update({ pending: count });
    return count;
  } catch {
    return status.pending; // storage unavailable — keep the last honest number
  }
}

/* ------------------------------------------------------------- pack store */

export async function savePack(pack: OfflineReviewPack): Promise<void> {
  await idbPut(PACK_STORE, pack);
}

export async function readPack(filter: ReviewFilter): Promise<OfflineReviewPack | null> {
  return idbGet<OfflineReviewPack>(PACK_STORE, filter);
}

export async function listPacks(): Promise<OfflineReviewPack[]> {
  return idbGetAll<OfflineReviewPack>(PACK_STORE);
}

export async function deletePack(filter: ReviewFilter): Promise<void> {
  await idbDelete(PACK_STORE, filter);
}

export async function deleteAllPacks(): Promise<void> {
  await idbClear(PACK_STORE);
}

/* --------------------------------------------------------- pending queue */

export async function enqueueReview(op: PendingReviewOp): Promise<void> {
  await idbPut(PENDING_STORE, op); // keyed by clientReviewId — a retry overwrites, never duplicates
  await refreshPendingCount();
  /* CP4 — ask the browser for a Background Sync wake-up: when connectivity
   * returns (even with every HANASO page closed) the service worker's
   * `sync` handler replays the queue. Feature-detected — Safari ignores it
   * and the foreground path (engine mount / online event / backoff timer)
   * still owns the retry. */
  try {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      void navigator.serviceWorker.ready
        .then((reg) => {
          const sync = (reg as ServiceWorkerRegistration & { sync?: { register(tag: string): Promise<void> } }).sync;
          if (sync) return sync.register('hanaso-sync');
          return undefined;
        })
        .catch(() => undefined);
    }
  } catch {
    /* never let the wake-up registration break the queue write */
  }
}

export async function pendingReviews(): Promise<PendingReviewOp[]> {
  return idbGetAll<PendingReviewOp>(PENDING_STORE);
}

export async function pendingReviewCount(): Promise<number> {
  try {
    return await idbCount(PENDING_STORE);
  } catch {
    return 0;
  }
}

export async function removePending(id: string): Promise<void> {
  await idbDelete(PENDING_STORE, id);
  await refreshPendingCount();
}

export async function clearPending(): Promise<void> {
  await idbClear(PENDING_STORE);
  update({ pending: 0 });
}

/* --------------------------------------------------------------- sync */

/**
 * Replay the pending reviews. A pending op is deleted ONLY after its endpoint
 * answered 2xx + ok (an applied OR a duplicate idempotent replay) — a failed
 * or refused send keeps the op for the next attempt (no local data loss).
 */
export async function syncPendingReviews(): Promise<SyncResult> {
  let ops: PendingReviewOp[];
  try {
    ops = await pendingReviews();
  } catch {
    return { sent: 0, failed: 0, remaining: 0, offline: false };
  }
  if (ops.length === 0) {
    update({ pending: 0, syncing: false, lastError: null });
    return { sent: 0, failed: 0, remaining: 0, offline: false };
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { sent: 0, failed: ops.length, remaining: ops.length, offline: true };
  }
  update({ syncing: true, lastError: null });
  let sent = 0;
  let failed = 0;
  for (const op of ops) {
    try {
      const res = await fetch(op.endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(op.body),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (res.ok && json?.ok) {
        await idbDelete(PENDING_STORE, op.id);
        sent += 1;
      } else {
        failed += 1;
      }
    } catch {
      failed += 1; // network dropped mid-sync — the op stays queued
    }
  }
  const remaining = await pendingReviewCount();
  update({
    pending: remaining,
    syncing: false,
    lastError: failed > 0 ? 'sync-failed' : null,
    lastSyncAt: failed === 0 && remaining === 0 ? Date.now() : status.lastSyncAt,
  });
  return { sent, failed, remaining, offline: false };
}
