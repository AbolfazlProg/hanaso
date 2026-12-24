/**
 * HANASO — the MANUAL lesson download door (OFFLINE-FIRST CP-2, 2026-12-23).
 *
 * CP-1 built the AUTO pre-download engine + the pack API. CP-2 builds the
 * learner's explicit door on the SAME rails (no parallel engine, no second
 * pack shape):
 *  - `listDownloadableLessons()` — the REAL next stations on the learning
 *    path (the same `/api/curriculum/lesson-pack` frontier the auto engine
 *    uses), each with its measured size estimate and its LOCAL state
 *    (fresh / stale / not saved) so the surface can render «downloaded»
 *    instead of a duplicate download;
 *  - `downloadLessonPack(chapter, station)` — the EXPLICIT single-station
 *    pack (`?chapter=&station=`, the CP-1 manual contract), gated by the
 *    mode law: `off` NEVER starts a new download (refused before ANY
 *    network call — Off really stops preparation, not just hides buttons);
 *    a FRESH saved pack is returned as deduped (no duplicate download);
 *    the asset prefetch skips everything already in the cache and VERIFY
 *    each landing afterwards (a quota-refused SW write is reported
 *    honestly, never silently half-saved);
 *  - quota/network failures are classified exactly like the review prepare
 *    door (one honest vocabulary across surfaces).
 */
import { readLessonPack, saveLessonPack, isLessonPackFresh, type LessonPackRecord } from './lessons';
import { writeLearnerScope } from './learner-scope';
import { readOfflineMode } from './mode';
import type { StationRunnerData } from '@/modules/curriculum/station-payload';
import type { OfflineAnswerKey } from '@/modules/curriculum/grade-key';

export type LessonDownloadState = 'none' | 'fresh' | 'stale';

export interface DownloadableLesson {
  chapterSlug: string;
  stationSlug: string;
  stationTitleFa: string;
  chapterTitleFa: string;
  /** The measured size estimate (payload + assets) the server reports. */
  sizeEstimateBytes: number;
  assetCount: number;
  state: LessonDownloadState;
}

export interface LessonDownloadResult {
  ok: boolean;
  reason?: 'off-mode' | 'quota' | 'network' | 'unknown' | 'no-content';
  /** true when a FRESH pack already existed — nothing was re-downloaded. */
  deduped?: boolean;
  assetsFetched: number;
  assetsSkipped: number;
  /** Assets whose cache write did not land (quota pressure) — honest count. */
  assetsMissing: number;
}

const EMPTY_RESULT: LessonDownloadResult = { ok: false, assetsFetched: 0, assetsSkipped: 0, assetsMissing: 0 };

interface PackStation {
  chapterSlug: string;
  stationSlug: string;
  stationTitleFa?: string;
  chapterTitleFa?: string;
  data: StationRunnerData;
  answerKey?: OfflineAnswerKey | null;
  assetUrls: string[];
  sizeEstimateBytes: number;
}

interface PackEnvelope {
  ok: boolean;
  data?: { learnerId?: string; stations?: PackStation[] };
}

async function fetchPack(params: string): Promise<{ ok: boolean; learnerId: string | null; stations: PackStation[] }> {
  try {
    const res = await fetch(`/api/curriculum/lesson-pack${params}`);
    if (!res.ok) return { ok: false, learnerId: null, stations: [] };
    const json = (await res.json()) as PackEnvelope;
    if (!json.ok || !json.data) return { ok: false, learnerId: null, stations: [] };
    return {
      ok: true,
      learnerId: typeof json.data.learnerId === 'string' ? json.data.learnerId : null,
      stations: json.data.stations ?? [],
    };
  } catch {
    return { ok: false, learnerId: null, stations: [] };
  }
}

function classifyStoreError(err: unknown): 'quota' | 'unknown' {
  const name = (err as { name?: string })?.name ?? '';
  const message = String((err as Error)?.message ?? '');
  return name === 'QuotaExceededError' || /quota/i.test(message) ? 'quota' : 'unknown';
}

/* ------------------------------------------------------------ the list door */

export interface LessonListOutcome {
  ok: boolean;
  lessons: DownloadableLesson[];
  reason?: 'network' | 'unknown';
}

/**
 * The frontier list for the manual surface. NOTE the CP-2 law: this runs ONLY
 * on an explicit user action in manual mode (the learner pressed «show the
 * next lessons») — manual never downloads (or even lists) content on its own;
 * in auto mode the engine already pre-downloaded, so this list is a REFRESH
 * door, not a hidden auto path.
 */
export async function listDownloadableLessons(count = 2): Promise<LessonListOutcome> {
  const pack = await fetchPack(`?count=${count}`);
  if (!pack.ok) return { ok: false, lessons: [], reason: 'network' };

  /* Merge the server frontier with the LOCAL truth: a station already saved
   * shows its real state (fresh = «downloaded», stale = «outdated») — the
   * duplicate-download prevention starts at the LIST, before any button. */
  const local: LessonPackRecord[] = [];
  for (const station of pack.stations) {
    const found = await readLessonPack(station.chapterSlug, station.stationSlug, pack.learnerId).catch(() => null);
    if (found) local.push(found);
  }

  const lessons: DownloadableLesson[] = pack.stations.map((station) => {
    const saved = local.find((p) => p.chapterSlug === station.chapterSlug && p.stationSlug === station.stationSlug);
    return {
      chapterSlug: station.chapterSlug,
      stationSlug: station.stationSlug,
      stationTitleFa: station.stationTitleFa ?? station.data.stationTitleFa,
      chapterTitleFa: station.chapterTitleFa ?? station.data.chapterTitleFa,
      sizeEstimateBytes: station.sizeEstimateBytes,
      assetCount: station.assetUrls.length,
      state: saved ? (isLessonPackFresh(saved) ? 'fresh' : 'stale') : 'none',
    };
  });
  return { ok: true, lessons };
}

/* ---------------------------------------------------------- the downlo door */

/**
 * Fetch only what is NOT already in the cache, then VERIFY the landing (the
 * SW's cache.put can refuse under quota — a missing entry is reported, never
 * silently half-saved). The pack record is written FIRST (a failed asset only
 * degrades that lesson's audio offline — the CP-1 law).
 */
async function prefetchAndVerify(urls: string[]): Promise<{
  fetched: number;
  skipped: number;
  missing: number;
}> {
  let fetched = 0;
  let skipped = 0;
  let missing = 0;
  for (const url of urls) {
    try {
      const cached = typeof caches !== 'undefined' ? await caches.match(url) : null;
      if (cached) {
        skipped += 1;
        continue;
      }
      const res = await fetch(url);
      if (!res.ok) {
        missing += 1;
        continue;
      }
      /* The SW's SWR handler caches same-origin media/writing-data; verify it
       * actually landed (a quota refusal inside the SW answers the fetch but
       * leaves no entry — count it honestly). */
      const landed = typeof caches !== 'undefined' ? await caches.match(url) : null;
      if (landed) fetched += 1;
      else missing += 1;
    } catch {
      missing += 1; // network dropped / storage refused — honest degrade
    }
  }
  return { fetched, skipped, missing };
}

/**
 * The explicit per-lesson download (the manual door; also the auto-mode
 * refresh door). The OFF law is enforced CLIENT-side before any network
 * call: `off` never prepares anything new — the learner must switch the mode
 * first (the mode law: off disables auto AND manual, it never deletes).
 */
export async function downloadLessonPack(chapterSlug: string, stationSlug: string): Promise<LessonDownloadResult> {
  if (readOfflineMode() === 'off') {
    return { ...EMPTY_RESULT, ok: false, reason: 'off-mode' };
  }

  /* Duplicate-download prevention: a FRESH local pack for this exact station
   * is the answered request — report the dedupe, re-download nothing. */
  const existing = await readLessonPack(chapterSlug, stationSlug).catch(() => null);
  if (existing && isLessonPackFresh(existing)) {
    return { ok: true, deduped: true, assetsFetched: 0, assetsSkipped: existing.assetUrls.length, assetsMissing: 0 };
  }

  const pack = await fetchPack(
    `?chapter=${encodeURIComponent(chapterSlug)}&station=${encodeURIComponent(stationSlug)}`,
  );
  if (!pack.ok) {
    return { ...EMPTY_RESULT, ok: false, reason: 'network' };
  }
  const station = pack.stations.find((s) => s.stationSlug === stationSlug && s.chapterSlug === chapterSlug);
  if (!station) {
    /* 200 with an empty/filtered list — locked/draft/not-on-frontier: the
     * server refused to pack this station (its gates are the truth). */
    return { ...EMPTY_RESULT, ok: false, reason: 'no-content' };
  }
  if (pack.learnerId) writeLearnerScope(pack.learnerId);

  try {
    await saveLessonPack(pack.learnerId ?? 'legacy', {
      chapterSlug: station.chapterSlug,
      stationSlug: station.stationSlug,
      data: station.data,
      ...(station.answerKey ? { answerKey: station.answerKey } : {}),
      assetUrls: station.assetUrls,
      sizeEstimateBytes: station.sizeEstimateBytes,
    });
  } catch (err) {
    return { ...EMPTY_RESULT, ok: false, reason: classifyStoreError(err) };
  }

  const assets = await prefetchAndVerify(station.assetUrls);
  return {
    ok: true,
    assetsFetched: assets.fetched,
    assetsSkipped: assets.skipped,
    assetsMissing: assets.missing,
  };
}
