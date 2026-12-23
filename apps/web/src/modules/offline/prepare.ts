/**
 * HANASO — the offline pack preparation (FINAL-UX CP-6).
 *
 * ONE prepare door shared by the AUTO engine and the manual button:
 *  - fetches the SAME session view as a pack and stores it in IndexedDB;
 *  - prefetches ONLY the assets those cards need (writing stroke data + card
 *    audio), SKIPPING everything already in the cache (no duplicate
 *    downloads); the service worker's version bump retires stale assets per
 *    release, so a skip can never serve wrong content;
 *  - classifies failures honestly (quota full vs network vs unknown) — the
 *    caller decides what to tell the learner; nothing is ever half-saved
 *    silently (the pack write happens BEFORE the asset prefetch, and a
 *    failed asset only degrades that card offline).
 */
import { collectPackAssets } from './assets';
import { parseDates } from './serialize';
import { savePack } from './reviews';
import { writeLearnerScope } from './learner-scope';
import type { OfflineReviewPack } from './types';

export interface PrepareOutcome {
  ok: boolean;
  pack?: OfflineReviewPack;
  count?: number;
  reason?: 'quota' | 'network' | 'unknown';
  assetsSkipped: number;
  assetsFetched: number;
}

export async function prepareOfflinePack(filter: string, limit = 50): Promise<PrepareOutcome> {
  let pack: OfflineReviewPack & { count?: number; learnerId?: string };
  try {
    const res = await fetch(`/api/review/offline-pack?filter=${filter}&limit=${limit}`);
    const raw = await res.text();
    const json = parseDates<{
      ok: boolean;
      data?: OfflineReviewPack & { count: number; learnerId?: string };
      error?: { message?: string };
    }>(raw);
    if (!res.ok || !json.ok || !json.data) {
      const reason: PrepareOutcome['reason'] = res.status >= 500 ? 'network' : 'unknown';
      return { ok: false, reason, assetsSkipped: 0, assetsFetched: 0 };
    }
    pack = json.data;
  } catch {
    return { ok: false, reason: 'network', assetsSkipped: 0, assetsFetched: 0 };
  }

  /* An empty deck is NOT a pack — nothing due right now. Saving it would
   * make the offline page claim a prepared deck that has nothing to serve and
   * block the next auto-prepare; the honest answer is «nothing to prepare». */
  if (!pack.entries.length) {
    return { ok: true, count: 0, assetsSkipped: 0, assetsFetched: 0 };
  }

  try {
    /* The pack carries its owner (the offline scope — a namespace, never a
     * credential); the mirror keeps the offline pages scoped without a
     * server round-trip. */
    if (typeof pack.learnerId === 'string' && pack.learnerId.length > 0) {
      writeLearnerScope(pack.learnerId);
    }
    await savePack(pack.learnerId ?? 'legacy', pack);
  } catch (err) {
    const name = (err as { name?: string })?.name ?? '';
    const message = String((err as Error)?.message ?? '');
    if (name === 'QuotaExceededError' || /quota/i.test(message)) {
      return { ok: false, reason: 'quota', assetsSkipped: 0, assetsFetched: 0 };
    }
    return { ok: false, reason: 'unknown', assetsSkipped: 0, assetsFetched: 0 };
  }

  const assets = await prefetchPackAssets(pack);
  return {
    ok: true,
    pack,
    count: pack.entries.length,
    assetsSkipped: assets.skipped,
    assetsFetched: assets.fetched,
  };
}

/** Fetch only what is NOT already cached; a failed asset degrades that card. */
export async function prefetchPackAssets(pack: OfflineReviewPack): Promise<{ skipped: number; fetched: number }> {
  const urls = collectPackAssets(pack);
  let skipped = 0;
  let fetched = 0;
  for (const url of urls) {
    try {
      const cached = typeof caches !== 'undefined' ? await caches.match(url) : null;
      if (cached) {
        skipped += 1;
        continue;
      }
      const res = await fetch(url);
      if (res.ok) fetched += 1;
    } catch {
      /* offline already / storage refused — the card degrades honestly */
    }
  }
  return { skipped, fetched };
}

/** The device's storage estimate for the honest status line (null = unknown). */
export async function storageEstimate(): Promise<{ usage: number; quota: number } | null> {
  try {
    if (typeof navigator === 'undefined' || !navigator.storage?.estimate) return null;
    const estimate = await navigator.storage.estimate();
    if (typeof estimate.usage !== 'number' || typeof estimate.quota !== 'number') return null;
    return { usage: estimate.usage, quota: estimate.quota };
  } catch {
    return null;
  }
}
