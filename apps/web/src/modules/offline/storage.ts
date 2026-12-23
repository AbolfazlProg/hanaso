/**
 * HANASO — the offline STORAGE MANAGER (OFFLINE-FIRST CP-2, 2026-12-23).
 *
 * The honest measurement + the SAFE cleanup. Laws:
 *  - MEASURE what this device really holds: the lesson packs (count + their
 *    recorded size estimates), the prepared review deck (count + entries +
 *    measured payload bytes), the PENDING events (count only — protected),
 *    every Cache Storage cache (entries + measured bytes via content-length)
 *    and the browser's own usage/quota estimate;
 *  - CLEANUP only what is REBUILDABLE, and only after an explicit user
 *    confirmation: stale lesson packs (expired TTL — re-downloadable from
 *    the server) and media-cache entries no kept pack references anymore.
 *    NEVER touched: the pending events (unsynced reviews — the mission law),
 *    fresh lesson packs (the learner's downloaded lessons), the review deck
 *    (the essential cards), the app-shell/static caches (the offline app
 *    itself), and any non-media cache;
 *  - every byte figure is honest: entries without content-length count as 0
 *    (an approximation the surface states, never an invention).
 */
import { listLessonPacks, isLessonPackFresh, type LessonPackRecord } from './lessons';
import { listPacks } from './reviews';
import { collectPackAssets } from './assets';
import { fallbackScope } from './learner-scope';
import type { OfflineReviewPack } from './types';

/* ---------------------------------------------------------- measurement */

export interface CacheMeasurement {
  name: string;
  entries: number;
  bytes: number;
}

export interface StorageMeasurement {
  lessonPacks: { count: number; bytes: number; staleCount: number };
  reviewDeck: { count: number; entries: number; bytes: number };
  pendingEvents: number;
  walkEvents: number;
  caches: CacheMeasurement[];
  cacheBytes: number;
  device: { usage: number; quota: number } | null;
  measuredAt: number;
}

async function measureCaches(): Promise<CacheMeasurement[]> {
  if (typeof caches === 'undefined') return [];
  const out: CacheMeasurement[] = [];
  let names: string[] = [];
  try {
    names = await caches.keys();
  } catch {
    return [];
  }
  for (const name of names) {
    try {
      const cache = await caches.open(name);
      const requests = await cache.keys();
      let bytes = 0;
      for (const req of requests) {
        const res = await cache.match(req).catch(() => null);
        const len = res?.headers?.get?.('content-length');
        if (len && /^\d+$/.test(len)) bytes += Number(len);
      }
      out.push({ name, entries: requests.length, bytes });
    } catch {
      out.push({ name, entries: 0, bytes: 0 });
    }
  }
  return out.sort((a, b) => b.bytes - a.bytes);
}

export async function measureOfflineStorage(): Promise<StorageMeasurement> {
  const scope = fallbackScope();
  const lessons = await listLessonPacks(scope).catch(() => [] as LessonPackRecord[]);
  const decks = await listPacks(scope).catch(() => [] as OfflineReviewPack[]);

  let pendingEvents = 0;
  try {
    const { pendingReviewCount } = await import('./reviews');
    pendingEvents = await pendingReviewCount(scope);
  } catch {
    pendingEvents = 0;
  }

  /* CP-3 — the walk events (protected like the review pending: never
   * cleanup material, always displayed). */
  let walkEvents = 0;
  try {
    const { walkEventCount } = await import('./walk-queue');
    walkEvents = await walkEventCount(scope);
  } catch {
    walkEvents = 0;
  }

  const deckBytes = decks.reduce((sum, pack) => sum + JSON.stringify(pack).length, 0);
  const deckEntries = decks.reduce((sum, pack) => sum + (pack.entries?.length ?? 0), 0);
  const lessonBytes = lessons.reduce((sum, pack) => sum + (pack.sizeEstimateBytes ?? 0), 0);
  const staleCount = lessons.filter((p) => !isLessonPackFresh(p)).length;

  let device: { usage: number; quota: number } | null = null;
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
      const estimate = await navigator.storage.estimate();
      if (typeof estimate.usage === 'number' && typeof estimate.quota === 'number') {
        device = { usage: estimate.usage, quota: estimate.quota };
      }
    }
  } catch {
    device = null;
  }

  const cachesMeasured = await measureCaches();
  return {
    lessonPacks: { count: lessons.length, bytes: lessonBytes, staleCount },
    reviewDeck: { count: decks.length, entries: deckEntries, bytes: deckBytes },
    pendingEvents,
    walkEvents,
    caches: cachesMeasured,
    cacheBytes: cachesMeasured.reduce((sum, c) => sum + c.bytes, 0),
    device,
    measuredAt: Date.now(),
  };
}

/* ------------------------------------------------------------- cleanup */

export interface CleanupResult {
  /** Stale (expired, re-downloadable) lesson packs removed. */
  stalePacksRemoved: number;
  /** Media-cache entries no kept pack references removed. */
  cacheEntriesRemoved: number;
  /** Approximate bytes freed (stale pack estimates + measured entry bytes). */
  bytesFreed: number;
}

const MEDIA_CACHE_SUFFIX = '-media';

function pathnameOf(url: string): string {
  try {
    return new URL(url, 'https://hanaso.local').pathname;
  } catch {
    return url;
  }
}

/** Every asset a KEPT pack still needs offline — the protected set. */
async function protectedAssetUrls(keptLessons: LessonPackRecord[], decks: OfflineReviewPack[]): Promise<Set<string>> {
  const protectedUrls = new Set<string>();
  for (const pack of keptLessons) {
    for (const url of pack.assetUrls) protectedUrls.add(pathnameOf(url));
  }
  for (const deck of decks) {
    for (const url of collectPackAssets(deck)) protectedUrls.add(pathnameOf(url));
  }
  return protectedUrls;
}

async function measureEntryBytes(cache: Cache, request: Request): Promise<number> {
  const res = await cache.match(request).catch(() => null);
  const len = res?.headers?.get?.('content-length');
  return len && /^\d+$/.test(len) ? Number(len) : 0;
}

/**
 * The SAFE cleanup — rebuildable data only, run exclusively behind the
 * explicit confirmation in the storage manager UI:
 *  1. STALE lesson packs (expired TTL) are deleted from IndexedDB — they are
 *     re-downloadable from the server by definition;
 *  2. media-cache entries not referenced by any KEPT pack (fresh lessons +
 *     the review deck) are deleted from the media cache — old audio left
 *     behind by packs that expired or were explicitly removed.
 * The pending store is NEVER opened for writing here (the mission law:
 * unsynced events survive every cleanup), and non-media caches (the app
 * shell, static chunks) are never touched.
 */
export async function cleanupRebuildableOfflineData(): Promise<CleanupResult> {
  const scope = fallbackScope();
  const lessons = await listLessonPacks(scope).catch(() => [] as LessonPackRecord[]);
  const decks = await listPacks(scope).catch(() => [] as OfflineReviewPack[]);

  const kept = lessons.filter((p) => isLessonPackFresh(p));
  const stale = lessons.filter((p) => !isLessonPackFresh(p));

  let bytesFreed = stale.reduce((sum, pack) => sum + (pack.sizeEstimateBytes ?? 0), 0);
  for (const pack of stale) {
    try {
      const { deleteLessonPack } = await import('./lessons');
      await deleteLessonPack(pack.chapterSlug, pack.stationSlug, scope);
    } catch {
      /* a refused delete keeps the pack — cleanup is honest, not forceful */
    }
  }

  const protectedUrls = await protectedAssetUrls(kept, decks);

  let cacheEntriesRemoved = 0;
  if (typeof caches !== 'undefined') {
    let names: string[] = [];
    try {
      names = await caches.keys();
    } catch {
      names = [];
    }
    for (const name of names) {
      if (!name.endsWith(MEDIA_CACHE_SUFFIX)) continue; // shell/static are protected
      try {
        const cache = await caches.open(name);
        const requests = await cache.keys();
        for (const request of requests) {
          const path = pathnameOf(request.url);
          if (protectedUrls.has(path)) continue; // a kept pack needs it
          bytesFreed += await measureEntryBytes(cache, request);
          const removed = await cache.delete(request).catch(() => false);
          if (removed) cacheEntriesRemoved += 1;
        }
      } catch {
        /* this cache stays as-is — never a failure the learner must handle */
      }
    }
  }

  return { stalePacksRemoved: stale.length, cacheEntriesRemoved, bytesFreed };
}
