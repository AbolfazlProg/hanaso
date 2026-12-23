/**
 * HANASO — offline pack + pending review queue (Phase-3 CP-2; OFFLINE-FIRST
 * CP-1 — the account-isolation law).
 *
 * The pack is a snapshot of the SAME session view; the pending queue is the
 * replay log. Sync replays each operation verbatim (same endpoint, same body,
 * same clientReviewId) — the server's idempotency law makes a retry a no-op,
 * and the server's FSRS stays the single final scheduler (multi-device
 * conflicts resolve server-side, never by a local merge).
 *
 * OFFLINE-FIRST CP-1: every pack/op row carries the learnerKey of the
 * identity that created it (account id when signed in, browser-local id
 * otherwise). Reads and the sync replay are scoped to the CURRENT identity
 * (+ this browser's pre-signup local key — the guest→account upgrade path).
 * Another account's rows are never read or replayed — they stay queued and
 * are surfaced for an explicit decision (listStrangerOps).
 */
import { idbClear, idbCount, idbDelete, idbGet, idbGetAll, idbPut, PACK_STORE, PENDING_STORE } from './idb';
import { replayableLearnerKeys, resolveLearnerKey } from './account';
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
    const count = (await pendingReviews()).length;
    update({ pending: count });
    return count;
  } catch {
    return status.pending; // storage unavailable — keep the last honest number
  }
}

/* ------------------------------------------------------------- pack store */

function packKey(learnerKey: string, filter: string): string {
  return `${learnerKey}:${filter}`;
}

export async function savePack(pack: OfflineReviewPack, learnerKey: string = resolveLearnerKey()): Promise<void> {
  await idbPut(PACK_STORE, { ...pack, key: packKey(learnerKey, pack.filter), learnerKey });
}

export async function readPack(
  filter: ReviewFilter,
  learnerKey: string = resolveLearnerKey(),
): Promise<OfflineReviewPack | null> {
  const row = await idbGet<OfflineReviewPack & { key: string; learnerKey: string }>(
    PACK_STORE,
    packKey(learnerKey, filter),
  );
  return row ?? null;
}

export async function listPacks(learnerKey: string = resolveLearnerKey()): Promise<OfflineReviewPack[]> {
  const all = await idbGetAll<OfflineReviewPack & { learnerKey?: string }>(PACK_STORE);
  return all.filter((pack) => pack.learnerKey === learnerKey);
}

export async function deletePack(filter: ReviewFilter, learnerKey: string = resolveLearnerKey()): Promise<void> {
  await idbDelete(PACK_STORE, packKey(learnerKey, filter));
}

export async function deleteAllPacks(learnerKey: string = resolveLearnerKey()): Promise<void> {
  const packs = await listPacks(learnerKey);
  await Promise.all(packs.map((pack) => idbDelete(PACK_STORE, packKey(learnerKey, pack.filter))));
}

/* --------------------------------------------------------- pending queue */

export async function enqueueReview(op: PendingReviewOp): Promise<void> {
  const learnerKey = op.learnerKey ?? resolveLearnerKey();
  await idbPut(PENDING_STORE, { ...op, learnerKey }); // keyed by clientReviewId — a retry overwrites, never duplicates
  await refreshPendingCount();
}

/** The current identity's replayable ops (in insertion order — the queue's law). */
export async function pendingReviews(learnerKeys: string[] = replayableLearnerKeys()): Promise<PendingReviewOp[]> {
  const all = await idbGetAll<PendingReviewOp & { learnerKey?: string }>(PENDING_STORE);
  return all.filter((op) => op.learnerKey && learnerKeys.includes(op.learnerKey)).sort((a, b) => a.at - b.at);
}

/** Ops from a DIFFERENT account (never auto-replayed; explicit UI decision). */
export async function listStrangerOps(): Promise<PendingReviewOp[]> {
  const keys = replayableLearnerKeys();
  const all = await idbGetAll<PendingReviewOp & { learnerKey?: string }>(PENDING_STORE);
  return all.filter((op) => !op.learnerKey || !keys.includes(op.learnerKey));
}

/** Explicit user action: re-stamp a stranger/legacy op to the CURRENT account. */
export async function claimOpsAsCurrent(ids: string[]): Promise<void> {
  const learnerKey = resolveLearnerKey();
  for (const id of ids) {
    const op = await idbGet<PendingReviewOp & { learnerKey?: string }>(PENDING_STORE, id);
    if (op) await idbPut(PENDING_STORE, { ...op, learnerKey });
  }
  await refreshPendingCount();
}

/** Explicit user action: discard a stranger/legacy op (informed removal only). */
export async function discardOps(ids: string[]): Promise<void> {
  for (const id of ids) {
    await idbDelete(PENDING_STORE, id);
  }
  await refreshPendingCount();
}

export async function pendingReviewCount(): Promise<number> {
  try {
    return (await pendingReviews()).length;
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
 * OFFLINE-FIRST CP-1: only the CURRENT identity's ops replay (another
 * account's rows stay untouched — listStrangerOps surfaces them).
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

/** Kept for the tests' raw-count door (legacy store reads). */
export async function rawPendingCount(): Promise<number> {
  try {
    return await idbCount(PENDING_STORE);
  } catch {
    return 0;
  }
}
