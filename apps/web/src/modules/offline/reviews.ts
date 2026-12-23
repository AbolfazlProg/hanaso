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
import { replayableLearnerKeys, resolveLearnerKey, restoreAccountMarkerIfNeeded } from './account';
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
  await restoreAccountMarkerIfNeeded().catch(() => undefined);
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

export async function readPack(filter: ReviewFilter, learnerKeyArg?: string): Promise<OfflineReviewPack | null> {
  await restoreAccountMarkerIfNeeded().catch(() => undefined);
  const learnerKey = learnerKeyArg ?? resolveLearnerKey();
  const row = await idbGet<OfflineReviewPack & { key: string; learnerKey: string }>(
    PACK_STORE,
    packKey(learnerKey, filter),
  );
  return row ?? null;
}

export async function listPacks(learnerKeyArg?: string): Promise<OfflineReviewPack[]> {
  await restoreAccountMarkerIfNeeded().catch(() => undefined);
  const learnerKey = learnerKeyArg ?? resolveLearnerKey();
  const all = await idbGetAll<OfflineReviewPack & { learnerKey?: string }>(PACK_STORE);
  return all.filter((pack) => pack.learnerKey === learnerKey);
}

export async function deletePack(filter: ReviewFilter, learnerKeyArg?: string): Promise<void> {
  await restoreAccountMarkerIfNeeded().catch(() => undefined);
  const learnerKey = learnerKeyArg ?? resolveLearnerKey();
  await idbDelete(PACK_STORE, packKey(learnerKey, filter));
}

export async function deleteAllPacks(learnerKeyArg?: string): Promise<void> {
  const packs = await listPacks(learnerKeyArg);
  const learnerKey = learnerKeyArg ?? resolveLearnerKey();
  await Promise.all(packs.map((pack) => idbDelete(PACK_STORE, packKey(learnerKey, pack.filter))));
}

/* --------------------------------------------------------- pending queue */

export async function enqueueReview(op: PendingReviewOp): Promise<void> {
  const learnerKey = op.learnerKey ?? resolveLearnerKey();
  await idbPut(PENDING_STORE, { ...op, learnerKey }); // keyed by clientReviewId — a retry overwrites, never duplicates
  await refreshPendingCount();
}

/** The current identity's replayable ops (in insertion order — the queue's law).
 * OFFLINE-FIRST CP-3: conflicted ops (a definitive server refusal) are
 * terminal — they never replay again; they stay for the explicit UI decision. */
export async function pendingReviews(learnerKeys: string[] = replayableLearnerKeys()): Promise<PendingReviewOp[]> {
  await restoreAccountMarkerIfNeeded().catch(() => undefined);
  const all = await idbGetAll<PendingReviewOp & { learnerKey?: string; conflicted?: boolean }>(PENDING_STORE);
  return all
    .filter((op) => op.learnerKey && learnerKeys.includes(op.learnerKey) && !op.conflicted)
    .sort((a, b) => a.at - b.at);
}

/** OFFLINE-FIRST CP-3 — the ops a definitive server answer REFUSED (kept for
 * the explicit decision, never silently dropped, never retried). */
export async function listConflictedOps(): Promise<
  Array<PendingReviewOp & { conflicted?: boolean; conflictMessage?: string }>
> {
  try {
    await restoreAccountMarkerIfNeeded().catch(() => undefined);
    const keys = replayableLearnerKeys();
    const all = await idbGetAll<
      PendingReviewOp & { learnerKey?: string; conflicted?: boolean; conflictMessage?: string }
    >(PENDING_STORE);
    return all.filter((op) => op.conflicted && op.learnerKey && keys.includes(op.learnerKey));
  } catch {
    return [];
  }
}

/** Ops from a DIFFERENT account (never auto-replayed; explicit UI decision). */
export async function listStrangerOps(): Promise<PendingReviewOp[]> {
  await restoreAccountMarkerIfNeeded().catch(() => undefined);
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

/** A definitive refusal status (the server's final structured answer). */
function isDefinitiveRefusal(status: number): boolean {
  /* 409 conflicts, 400 validation, 404 unknown item — the event can never
   * succeed as-is. 5xx and network failures stay retryable (never data loss
   * on a transient outage). */
  return status === 409 || status === 400 || status === 404;
}

/**
 * Replay the pending ops (reviews + walk actions, in `at` order). A pending
 * op is deleted ONLY after its endpoint answered 2xx + ok (an applied OR a
 * duplicate idempotent replay) — a failed or refused send keeps the op for
 * the next attempt (no local data loss).
 * OFFLINE-FIRST CP-1: only the CURRENT identity's ops replay (another
 * account's rows stay untouched — listStrangerOps surfaces them).
 * OFFLINE-FIRST CP-3: a DEFINITIVE refusal (409/400/404) marks the op
 * `conflicted` with the server's own Persian message — it never silently
 * disappears and never retries forever; the UI surfaces it with an
 * explicit discard. The server remains the final truth (PostgreSQL + the
 * server FSRS/progress logic are never locally merged).
 */
export async function syncPendingReviews(): Promise<SyncResult> {
  let ops: PendingReviewOp[];
  try {
    await restoreAccountMarkerIfNeeded().catch(() => undefined);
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
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: { message?: string } } | null;
      if (res.ok && json?.ok) {
        await idbDelete(PENDING_STORE, op.id);
        sent += 1;
      } else if (isDefinitiveRefusal(res.status)) {
        /* The server's final answer: keep the op, flag it, surface the reason —
         * never a silent drop, never an infinite retry. */
        await idbPut(PENDING_STORE, {
          ...op,
          conflicted: true,
          conflictMessage: json?.error?.message ?? `server-refused-${res.status}`,
        });
        failed += 1;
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
