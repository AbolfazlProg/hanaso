/**
 * HANASO — offline pack + pending review queue (Phase-3 CP-2;
 * OFFLINE-FIRST CP-1: learner-scoped stores).
 *
 * The pack is a snapshot of the SAME session view; the pending queue is the
 * replay log. Sync replays each operation verbatim (same endpoint, same body,
 * same clientReviewId) — the server's idempotency law makes a retry a no-op,
 * and the server's FSRS stays the single final scheduler (multi-device
 * conflicts resolve server-side, never by a local merge).
 *
 * CP-1 law (G3): records are keyed by the OWNING learner. A pending op
 * replays ONLY under its own learner's session; legacy (pre-v2) ops keep
 * today's semantics (they replay under the current session — an unsynced
 * event is never dropped, never silently orphaned).
 */
import {
  idbDelete,
  idbGetAll,
  idbGetAllByScope,
  idbPut,
  PACK_STORE,
  PENDING_STORE,
  scopedKey,
  LEGACY_SCOPE,
} from './idb';
import { fallbackScope } from './learner-scope';
import type { OfflineReviewPack, PendingReviewOp, ReviewFilter, SyncResult, SyncStatus } from './types';
import { notifySyncEnqueued } from './sync-scheduler';

/** The persisted shape of a pack (v2: scope fields + the pack itself). */
export type ScopedPackRecord = OfflineReviewPack & { key: string; learnerId: string };

/** The persisted shape of a pending op (v2: scope fields + the op itself). */
export type ScopedPendingRecord = PendingReviewOp & { key: string; learnerId: string };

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
export async function refreshPendingCount(learnerId?: string | null): Promise<number> {
  try {
    const scope = learnerId ?? fallbackScope();
    const own = await idbGetAllByScope<ScopedPendingRecord>(PENDING_STORE, scope);
    const legacy = await idbGetAllByScope<ScopedPendingRecord>(PENDING_STORE, LEGACY_SCOPE);
    update({ pending: own.length + legacy.length });
    return own.length + legacy.length;
  } catch {
    return status.pending; // storage unavailable — keep the last honest number
  }
}

/* ------------------------------------------------------------- pack store */

export async function savePack(learnerId: string, pack: OfflineReviewPack): Promise<void> {
  const record: ScopedPackRecord = {
    ...pack,
    key: scopedKey(learnerId, pack.filter),
    learnerId,
  };
  await idbPut(PACK_STORE, record);
}

/** The learner's pack for a filter (scope-nullable → the mirror/legacy law). */
export async function readPack(filter: ReviewFilter, learnerId?: string | null): Promise<OfflineReviewPack | null> {
  const scope = learnerId ?? fallbackScope();
  try {
    const packs = await idbGetAllByScope<ScopedPackRecord>(PACK_STORE, scope);
    const found = packs.find((p) => p.filter === filter) ?? null;
    return found;
  } catch {
    return null;
  }
}

export async function listPacks(learnerId?: string | null): Promise<OfflineReviewPack[]> {
  const scope = learnerId ?? fallbackScope();
  try {
    return await idbGetAllByScope<ScopedPackRecord>(PACK_STORE, scope);
  } catch {
    return [];
  }
}

export async function deletePack(filter: ReviewFilter, learnerId?: string | null): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  const packs = await idbGetAllByScope<ScopedPackRecord>(PACK_STORE, scope);
  for (const p of packs) {
    if (p.filter === filter) await idbDelete(PACK_STORE, p.key);
  }
}

/** Honest scope law: the legacy packs (pre-v2, unknown owner) may be swept —
 * they are re-creatable snapshots; the pending events NEVER are. */
export async function deleteAllPacks(learnerId?: string | null): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  if (scope === LEGACY_SCOPE) {
    const all = await idbGetAll<ScopedPackRecord & { key: string }>(PACK_STORE).catch(() => []);
    for (const p of all) await idbDelete(PACK_STORE, p.key);
    return;
  }
  const packs = await idbGetAllByScope<ScopedPackRecord>(PACK_STORE, scope);
  for (const p of packs) await idbDelete(PACK_STORE, p.key);
}

/* --------------------------------------------------------- pending queue */

export async function enqueueReview(op: PendingReviewOp, learnerId?: string | null): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  const record: ScopedPendingRecord = {
    ...op,
    key: scopedKey(scope, op.id), // same clientReviewId → a retry overwrites, never duplicates
    learnerId: scope,
  };
  await idbPut(PENDING_STORE, record);
  await refreshPendingCount(scope);
  /* CP-4: the enqueue registers the Background Sync tag — the browser
   * replays it when the network returns (even with every page closed);
   * unsupported browsers fall through to the foreground triggers. */
  notifySyncEnqueued();
}

/**
 * The ops eligible to replay under the current session: the current scope's
 * OWN ops + the legacy ops (they keep today's semantics — an unsynced event
 * from before v2 is never dropped by the scoping change). Ops belonging to a
 * DIFFERENT learner are never replayed under this session (the G3 law).
 */
export async function pendingReviews(learnerId?: string | null): Promise<ScopedPendingRecord[]> {
  const scope = learnerId ?? fallbackScope();
  const own = await idbGetAllByScope<ScopedPendingRecord>(PENDING_STORE, scope);
  const legacy = scope === LEGACY_SCOPE ? [] : await idbGetAllByScope<ScopedPendingRecord>(PENDING_STORE, LEGACY_SCOPE);
  const ops = [...own, ...legacy];
  /* Chronological replay (CP-3's per-item ordering law starts here): the
   * store returns primary-key order; the queue's honest order is the event
   * time, so the replay is sorted by `at` (stable for same-timestamp ops). */
  return ops.sort((a, b) => a.at - b.at);
}

export async function pendingReviewCount(learnerId?: string | null): Promise<number> {
  try {
    const scope = learnerId ?? fallbackScope();
    const own = await idbGetAllByScope<ScopedPendingRecord>(PENDING_STORE, scope);
    const legacy =
      scope === LEGACY_SCOPE ? [] : await idbGetAllByScope<ScopedPendingRecord>(PENDING_STORE, LEGACY_SCOPE);
    return own.length + legacy.length;
  } catch {
    return 0;
  }
}

export async function removePending(id: string, learnerId?: string | null): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  await idbDelete(PENDING_STORE, scopedKey(scope, id));
}

export async function clearPending(learnerId?: string | null): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  const ops = await idbGetAllByScope<ScopedPendingRecord>(PENDING_STORE, scope);
  for (const op of ops) await idbDelete(PENDING_STORE, op.key);
  update({ pending: 0 });
}

/* --------------------------------------------------------------- sync */

/**
 * Replay the pending reviews. A pending op is deleted ONLY after its endpoint
 * answered 2xx + ok (an applied OR a duplicate idempotent replay) — a failed
 * or refused send keeps the op for the next attempt (no local data loss).
 */
export async function syncPendingReviews(): Promise<SyncResult> {
  let ops: ScopedPendingRecord[];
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
  const scope = fallbackScope();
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
        /* Delete under the op's OWN scope (legacy ops live under legacy). */
        await idbDelete(PENDING_STORE, scopedKey(op.learnerId ?? scope, op.id)).catch(() => undefined);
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
