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
}

export type PendingRating = 'again' | 'hard' | 'good' | 'easy';

/** One locally-queued review — replayed verbatim (same idempotency key).
 * OFFLINE-FIRST CP-1: `learnerKey` scopes the row to the identity that
 * created it (account id / browser-local id) — two accounts on one browser
 * never replay each other's events. */
export interface PendingReviewOp {
  /** clientReviewId — the SAME uuid the online submit would carry. */
  id: string;
  endpoint: string;
  body: unknown;
  rating: PendingRating;
  at: number;
  itemLabel?: string;
  learnerKey?: string;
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

export const PACK_TTL_MS = 7 * 24 * 60 * 60 * 1000;
