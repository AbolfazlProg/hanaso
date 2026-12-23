/**
 * HANASO — the offline storage management (OFFLINE-FIRST CP-2, 2026-12-23).
 *
 * The honest device-truth panel + the EXPLICIT removal doors:
 *  - `storageBreakdown`: the Cache API entries HANASO owns (prepared-lesson
 *    pages + media) with per-cache byte estimates, the pending-op count and
 *    the pack-card count, plus the browser's overall storage estimate
 *    (usage/quota — the SAME `navigator.storage.estimate` the prepare flow
 *    already trusts);
 *  - `deletePreparedContent`: the confirm-gated removal of prepared lessons
 *    (HTML + metadata), review packs, and cached media — the explicit,
 *    independent action the owner ordered («اگر حذف محتوای دانلودشده
 *    مدنظر است، این کار باید یک اقدام مستقل، واضح و دارای تأیید کاربر
 *    باشد»). It NEVER touches the pending queue (unsynced events are never
 *    collateral damage) and NEVER runs implicitly on any mode change.
 *  - Quota failures are classified by the caller (the prepare flow already
 *    reports `quota`); here every removal is best-effort and reported.
 */
import { idbGetAll, LESSON_STORE, PACK_STORE, PENDING_STORE } from './idb';
import { resolveLearnerKey, replayableLearnerKeys, restoreAccountMarkerIfNeeded } from './account';
import { LESSONS_CACHE_NAME } from './lessons';
import type { OfflineReviewPack, PendingReviewOp } from './types';

/** The SW's media cache prefix (version-scoped) — never hardcodes a version. */
const MEDIA_CACHE_PREFIX = 'hanaso-pwa-';
const MEDIA_CACHE_SUFFIX = '-media';

export interface CacheBreakdown {
  name: string;
  label: 'lessons' | 'media';
  entries: number;
  bytes: number;
}

export interface StorageBreakdown {
  caches: CacheBreakdown[];
  mediaBytes: number;
  lessonBytes: number;
  pendingOps: number;
  packCards: number;
  browser: { usage: number; quota: number } | null;
}

async function cacheBreakdown(name: string, label: 'lessons' | 'media'): Promise<CacheBreakdown> {
  try {
    if (typeof caches === 'undefined') return { name, label, entries: 0, bytes: 0 };
    const cache = await caches.open(name);
    const requests = await cache.keys();
    let bytes = 0;
    for (const req of requests) {
      const res = await cache.match(req);
      if (!res) continue;
      const len = Number(res.headers.get('content-length') ?? 0);
      bytes +=
        len > 0
          ? len
          : (
              await res
                .clone()
                .text()
                .catch(() => '')
            ).length;
    }
    return { name, label, entries: requests.length, bytes };
  } catch {
    return { name, label, entries: 0, bytes: 0 };
  }
}

/** The honest device-truth snapshot for the storage panel. */
export async function storageBreakdown(): Promise<StorageBreakdown> {
  await restoreAccountMarkerIfNeeded().catch(() => undefined);
  const breakdown: StorageBreakdown = {
    caches: [],
    mediaBytes: 0,
    lessonBytes: 0,
    pendingOps: 0,
    packCards: 0,
    browser: null,
  };
  try {
    if (typeof caches !== 'undefined') {
      const names = await caches.keys();
      const lessonCache = await cacheBreakdown(LESSONS_CACHE_NAME, 'lessons');
      breakdown.caches.push(lessonCache);
      breakdown.lessonBytes = lessonCache.bytes;
      for (const name of names) {
        if (name.startsWith(MEDIA_CACHE_PREFIX) && name.endsWith(MEDIA_CACHE_SUFFIX)) {
          const media = await cacheBreakdown(name, 'media');
          breakdown.caches.push(media);
          breakdown.mediaBytes += media.bytes;
        }
      }
    }
  } catch {
    /* the panel degrades to zero-rows honestly */
  }
  try {
    const keys = replayableLearnerKeys();
    const ops = (await idbGetAll<PendingReviewOp & { learnerKey?: string }>(PENDING_STORE)).filter(
      (op) => op.learnerKey && keys.includes(op.learnerKey),
    );
    breakdown.pendingOps = ops.length;
  } catch {
    /* storage unavailable — keep the honest zero */
  }
  try {
    const learnerKey = resolveLearnerKey();
    const packs = (await idbGetAll<OfflineReviewPack & { learnerKey?: string }>(PACK_STORE)).filter(
      (pack) => pack.learnerKey === learnerKey,
    );
    breakdown.packCards = packs.reduce((total, pack) => total + pack.entries.length, 0);
  } catch {
    /* storage unavailable */
  }
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
      const estimate = await navigator.storage.estimate();
      if (typeof estimate.usage === 'number' && typeof estimate.quota === 'number') {
        breakdown.browser = { usage: estimate.usage, quota: estimate.quota };
      }
    }
  } catch {
    /* the browser refuses the estimate — the row hides */
  }
  return breakdown;
}

export interface DeleteOutcome {
  ok: boolean;
  lessonsRemoved: number;
  packsRemoved: number;
  mediaCleared: number;
}

/**
 * The EXPLICIT, confirm-gated removal (the owner's independent action):
 * removes prepared lesson pages + metadata, review packs and cached media.
 * NEVER touches the pending queue — unsynced events survive every removal.
 */
export async function deletePreparedContent(options: {
  lessons?: boolean;
  packs?: boolean;
  media?: boolean;
}): Promise<DeleteOutcome> {
  const outcome: DeleteOutcome = { ok: true, lessonsRemoved: 0, packsRemoved: 0, mediaCleared: 0 };
  const learnerKey = resolveLearnerKey();
  try {
    if (options.lessons) {
      const { deleteAllPreparedLessons } = await import('./lessons');
      const before = (await idbGetAll<{ href: string }>(LESSON_STORE)).length;
      await deleteAllPreparedLessons();
      outcome.lessonsRemoved = before;
    }
  } catch {
    outcome.ok = false;
  }
  try {
    if (options.packs) {
      const { deleteAllPacks } = await import('./reviews');
      const rows = (await idbGetAll<OfflineReviewPack & { learnerKey?: string }>(PACK_STORE)).filter(
        (pack) => pack.learnerKey === learnerKey,
      );
      outcome.packsRemoved = rows.length;
      await deleteAllPacks(learnerKey);
    }
  } catch {
    outcome.ok = false;
  }
  try {
    if (options.media && typeof caches !== 'undefined') {
      const names = await caches.keys();
      for (const name of names) {
        if (name.startsWith(MEDIA_CACHE_PREFIX) && name.endsWith(MEDIA_CACHE_SUFFIX)) {
          if (await caches.delete(name)) outcome.mediaCleared += 1;
        }
      }
    }
  } catch {
    outcome.ok = false;
  }
  return outcome;
}
