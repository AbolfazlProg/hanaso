/**
 * HANASO — offline STATION pack preparation (OFFLINE-ROOT CP3, 2026-12-24).
 *
 * The review packs (prepare.ts) snapshot the REVIEW queue. This is the
 * LESSON side of offline: prepare a whole CHAPTER's stations so the learner
 * can walk lessons — especially the writing practice — with no connection:
 *
 *  1. fetch the manifest from /api/offline/station-pack (public asset URLs
 *     only — NO answer material, SKL-013 untouched);
 *  2. cache every station PAGE into the service worker's durable
 *     `hanaso-stations` cache (HTML + the chunks its HTML links) so the SW's
 *     stationNavigation serves them offline;
 *  3. prefetch the writing stroke data + audio into the shared caches
 *     (skipping what is already cached — no duplicate downloads);
 *  4. record the pack in IndexedDB (`stationPacks`, key = chapter) with an
 *     honest count + age, so the offline surfaces can list it.
 *
 * Honesty laws (same as the review packs): a failed page/asset degrades that
 * station honestly (the SW falls back to the offline shell for it); the pack
 * write happens only after a successful manifest; nothing is half-saved
 * silently. Grading/completion still need the server — the station UI says
 * so (CP3's honest limits).
 */
import { idbClear, idbDelete, idbGetAll, idbPut, STATION_PACK_STORE } from './idb';

export const STATION_CACHE_NAME = 'hanaso-stations';
export const STATION_PACK_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export interface OfflineStationPack {
  chapter: string;
  titleFa: string;
  stationCount: number;
  /** The station page URLs this pack cached (evidence + debugging). */
  urls: string[];
  preparedAt: number;
  expiresAt: number;
}

export interface StationPackManifest {
  chapter: string;
  titleFa: string;
  stations: Array<{ slug: string; url: string }>;
  writing: string[];
  audio: string[];
}

export interface StationPackOutcome {
  ok: boolean;
  pack?: OfflineStationPack;
  reason?: 'network' | 'quota' | 'unknown';
  pagesCached: number;
  assetsFetched: number;
  assetsSkipped: number;
}

export async function prepareStationPack(chapterSlug: string): Promise<StationPackOutcome> {
  let manifest: StationPackManifest;
  try {
    const res = await fetch(`/api/offline/station-pack?chapter=${encodeURIComponent(chapterSlug)}`);
    const json = (await res.json().catch(() => null)) as { ok?: boolean; data?: StationPackManifest } | null;
    if (!res.ok || !json?.ok || !json.data) {
      return {
        ok: false,
        reason: res.status >= 500 ? 'network' : 'unknown',
        pagesCached: 0,
        assetsFetched: 0,
        assetsSkipped: 0,
      };
    }
    manifest = json.data;
  } catch {
    return { ok: false, reason: 'network', pagesCached: 0, assetsFetched: 0, assetsSkipped: 0 };
  }

  /* 2) the station pages — HTML + linked chunks into the durable cache. */
  let pagesCached = 0;
  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(STATION_CACHE_NAME);
      for (const station of manifest.stations) {
        try {
          const existing = await cache.match(station.url);
          if (existing) {
            pagesCached += 1;
            continue;
          }
          const res = await fetch(station.url);
          if (res.ok) {
            const html = await res.text();
            await cache.put(station.url, new Response(html, res));
            /* the chunks the page links (same regex the worker uses) */
            const urls = new Set<string>();
            for (const match of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) urls.add(match[1]!);
            for (const url of urls) {
              const assetCached = await cache.match(url);
              if (assetCached) continue;
              const asset = await fetch(url);
              if (asset.ok) await cache.put(url, asset);
            }
            pagesCached += 1;
          }
        } catch {
          /* one failed page degrades to the offline shell for that station */
        }
      }
    }
  } catch {
    /* CacheStorage refused (quota) — the pages still fetched online later */
  }

  /* 3) writing data + audio — plain fetches: the SW's media handler caches
   *    them; when the SW is not controlling yet, cache explicitly. */
  let assetsFetched = 0;
  let assetsSkipped = 0;
  const assetUrls = [...manifest.writing, ...manifest.audio];
  for (const url of assetUrls) {
    try {
      const cached = typeof caches !== 'undefined' ? await caches.match(url) : null;
      if (cached) {
        assetsSkipped += 1;
        continue;
      }
      const res = await fetch(url);
      if (res.ok) {
        assetsFetched += 1;
        if (typeof caches !== 'undefined') {
          /* belt-and-braces: the SW handler usually already cached it; a
           * duplicate put of the same immutable URL is harmless */
          const cache = await caches.open(
            url.startsWith('/writing-data/') || url.startsWith('/audio/') ? 'hanaso-media' : 'hanaso-static',
          );
          void cache.put(url, res.clone()).catch(() => undefined);
        }
      }
    } catch {
      /* offline already — the station degrades honestly when used offline */
    }
  }

  /* 4) the IDB record (after the manifest + page caching — never before). */
  const now = Date.now();
  const pack: OfflineStationPack = {
    chapter: manifest.chapter,
    titleFa: manifest.titleFa,
    stationCount: manifest.stations.length,
    urls: manifest.stations.map((s) => s.url),
    preparedAt: now,
    expiresAt: now + STATION_PACK_TTL_MS,
  };
  try {
    await idbPut(STATION_PACK_STORE, pack);
  } catch (err) {
    const name = (err as { name?: string })?.name ?? '';
    if (name === 'QuotaExceededError' || /quota/i.test(String((err as Error)?.message ?? ''))) {
      return { ok: false, reason: 'quota', pagesCached, assetsFetched, assetsSkipped };
    }
    /* the caches hold the content; the record is bookkeeping — keep going */
  }
  return { ok: true, pack, pagesCached, assetsFetched, assetsSkipped };
}

export async function listStationPacks(): Promise<OfflineStationPack[]> {
  try {
    return await idbGetAll<OfflineStationPack>(STATION_PACK_STORE);
  } catch {
    return [];
  }
}

export async function deleteStationPack(chapter: string): Promise<void> {
  try {
    await idbDelete(STATION_PACK_STORE, chapter);
  } catch {
    /* IDB unavailable — nothing else held the record */
  }
}

export async function deleteAllStationPacks(): Promise<void> {
  try {
    await idbClear(STATION_PACK_STORE);
  } catch {
    /* IDB unavailable */
  }
}
