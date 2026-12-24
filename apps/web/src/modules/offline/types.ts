/**
 * HANASO — OFFLINE REVIEW types (Phase-3 CP-2, 2026-12-21).
 *
 * ONE law: offline review is NOT a second review engine. The pack carries the
 * SAME resolved card DTOs the online session renders (produced by the same
 * `loadReviewSessionView`), and the pending queue replays the SAME submit
 * endpoints with the SAME clientReviewId (idempotent). FSRS is computed
 * locally only to preview the due line; the SERVER recomputes the final truth
 * at sync time (multi-device conflicts resolve there, never here).
 */
import type { AllRunnerEntry } from '@/app/review/all/all-review-runner';
import type { ReviewFilter } from '@/app/review/session-view';

export type { ReviewFilter };

export type { FsrsCardState } from '@/modules/fsrs/card-state';

/** A prepared offline deck — the same entries the online view serves. */
export interface OfflineReviewPack {
  filter: ReviewFilter;
  entries: AllRunnerEntry[];
  /** The PRIMARY card ordinals (one per item) — the counter's source. */
  primaryOrder: number[];
  primaryTotal: number;
  /** The ABSOLUTE session-queue indices (the server pointer's coordinates). */
  absoluteIndices: number[];
  preparedAt: string;
  /** A pack is a snapshot, not a promise — honest staleness after this date. */
  expiresAt: string;
  /** CP4 — the deck's position survives a refresh/restart (the offline session
   * is the local queue; without this a refresh restarted the deck at card 0). */
  position?: number;
}

export type PendingRating = 'again' | 'hard' | 'good' | 'easy';

/** One locally-queued review — replayed verbatim (same idempotency key). */
export interface PendingReviewOp {
  /** clientReviewId — the SAME uuid the online submit would carry. */
  id: string;
  endpoint: string;
  body: unknown;
  rating: PendingRating;
  at: number;
  itemLabel?: string;
}

export interface SyncResult {
  sent: number;
  failed: number;
  remaining: number;
  offline: boolean;
}

export interface SyncStatus {
  pending: number;
  syncing: boolean;
  lastError: string | null;
  lastSyncAt: number | null;
}

/* -------------------------------------------------- CP4 — the 5 sync states
 *
 * The learner-facing truth, derived (never stored separately):
 *  - 'syncing' — a replay is in flight right now;
 *  - 'failed'  — ops REMAIN queued after a failed replay (backoff retries);
 *  - 'pending' — ops queued, waiting for connectivity / the next attempt;
 *  - 'synced'  — everything flushed, the server confirmed it all;
 *  - 'idle'    — nothing queued and nothing has ever needed a flush.
 * An op is NEVER marked synced before the SERVER confirmed it (2xx + ok). */
export type SyncState = 'idle' | 'pending' | 'syncing' | 'failed' | 'synced';

export function syncStateOf(status: SyncStatus): SyncState {
  if (status.syncing) return 'syncing';
  if (status.pending > 0 && status.lastError) return 'failed';
  if (status.pending > 0) return 'pending';
  if (status.lastSyncAt !== null) return 'synced';
  return 'idle';
}

export const PACK_TTL_MS = 7 * 24 * 60 * 60 * 1000;
