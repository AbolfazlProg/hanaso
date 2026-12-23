/**
 * HANASO — offline lesson preparation (OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * The prepare door (auto in mode «auto», per-lesson button in «manual»):
 *  1. asks the server for the learner's NEXT preparable stations
 *     (`/api/offline/lessons/plan` — the server resolves the real learning
 *     path, prerequisites and completion state; a locked chapter or an
 *     unmet-prerequisite station is NEVER offered; completed stations are
 *     never re-downloaded);
 *  2. fetches each station page's own HTML (the same server-rendered page
 *     the learner would open — auth included via same-origin cookies) and
 *     puts it in the Cache API store `hanaso-lessons` (kept by sw.js v6);
 *     offline, the SW's network-first navigation serves the cached page for
 *     ITSELF — the prepared lesson opens with the network down;
 *  3. walks the HTML for its hashed JS/CSS chunks (fetched once → the SW's
 *     static cache keeps them) and for the media URLs the page's data
 *     references (audio + writing data → the SW's media cache, SWR);
 *  4. records the honest metadata in IndexedDB (`lessons` store): title,
 *     href, release id, sizes — the offline home lists from it.
 *
 * Staleness: each record carries the release id at prepare time (from the
 * plan response — the same build identity /api/health reports). A record
 * from another release is re-prepared while online and marked «قدیمی» while
 * offline. Quota failures are classified honestly (never half-saved
 * silently: metadata is written only after the HTML is cached).
 */
import { idbDelete, idbGetAll, idbPut, LESSON_STORE } from './idb';
import { replayableLearnerKeys, resolveLearnerKey, restoreAccountMarkerIfNeeded } from './account';
import { parseDates } from './serialize';

export interface LessonPlanStation {
  chapterSlug: string;
  stationSlug: string;
  titleFa: string;
  href: string;
  /** 'frontier' = playable right now; 'next' = becomes playable after the frontier completes. */
  role: 'frontier' | 'next';
  estMinutes: number | null;
}

export interface LessonPlan {
  release: string;
  lessons: LessonPlanStation[];
  mapHref: string | null;
  mapTitle: string | null;
}

/** The cached-lesson catalog row (IndexedDB `lessons` store, key = href). */
export interface PreparedLesson {
  href: string;
  chapterSlug: string;
  stationSlug: string;
  titleFa: string;
  role: 'frontier' | 'next' | 'map';
  estMinutes: number | null;
  release: string;
  learnerKey: string;
  preparedAt: string;
  htmlBytes: number;
  assetCount: number;
}

export interface PrepareLessonsOutcome {
  ok: boolean;
  reason?: 'network' | 'quota' | 'unknown' | 'guest';
  lessons: PreparedLesson[];
  assetsFetched: number;
  assetsSkipped: number;
}

/** The SW-side cache the HTML lands in (kept by every worker version). */
export const LESSONS_CACHE_NAME = 'hanaso-lessons';

async function fetchPlan(): Promise<LessonPlan | null> {
  try {
    const res = await fetch('/api/offline/lessons/plan', { cache: 'no-store' });
    if (!res.ok) return null;
    const json = parseDates<{ ok: boolean; data?: LessonPlan }>(await res.text());
    if (!json.ok || !json.data) return null;
    return json.data;
  } catch {
    return null; // offline / server unreachable — nothing to prepare
  }
}

/**
 * Extract the hashed build chunks + media URLs a station page references.
 * The JS/CSS links are plain HTML attributes; media URLs live inside the
 * inline RSC flight data (JSON-escaped — both plain and `\/`-escaped forms
 * are handled). CSS files are fetched to walk their font url(...) refs.
 */
export async function extractPageAssets(html: string): Promise<{ chunks: string[]; media: string[] }> {
  const chunks = new Set<string>();
  for (const match of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) chunks.add(match[1]!);
  for (const cssUrl of [...chunks].filter((url) => url.endsWith('.css'))) {
    try {
      const res = await fetch(cssUrl);
      if (!res.ok) continue;
      const css = await res.text();
      for (const match of css.matchAll(/url\((['"]?)(\/_next\/static\/media\/[^)'"]+)\1\)/g)) {
        chunks.add(match[2]!);
      }
    } catch {
      /* fonts are a visual nicety — the lesson still works */
    }
  }
  const media = new Set<string>(['/writing-data/index.json']);
  const unescaped = html.replace(/\\u002[fF]/g, '/').replace(/\\\//g, '/');
  for (const match of unescaped.matchAll(/((?:\/audio|\/writing-data)\/[^"'\\\s)<>]+?\.(?:opus|m4a|json))/g)) {
    media.add(match[1]!);
  }
  return { chunks: [...chunks], media: [...media] };
}

async function cacheLessonPage(href: string): Promise<{ ok: boolean; html: string; bytes: number; reason?: string }> {
  try {
    if (typeof caches === 'undefined') return { ok: false, html: '', bytes: 0, reason: 'quota' };
    const res = await fetch(href, { cache: 'no-store' });
    if (!res.ok) return { ok: false, html: '', bytes: 0, reason: `http-${res.status}` };
    const html = await res.text();
    const cache = await caches.open(LESSONS_CACHE_NAME);
    /* Reconstruct a cacheable Response (the consumed body cannot be reused). */
    const body = new Response(html, {
      status: 200,
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
    });
    await cache.put(href, body);
    return { ok: true, html, bytes: new Blob([html]).size };
  } catch (err) {
    const name = (err as { name?: string })?.name ?? '';
    const message = String((err as Error)?.message ?? '');
    if (name === 'QuotaExceededError' || /quota/i.test(message)) {
      return { ok: false, html: '', bytes: 0, reason: 'quota' };
    }
    return { ok: false, html: '', bytes: 0, reason: 'network' };
  }
}

async function prefetchAssets(urls: string[]): Promise<{ fetched: number; skipped: number }> {
  let fetched = 0;
  let skipped = 0;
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
      /* offline already / storage refused — the asset degrades honestly */
    }
  }
  return { fetched, skipped };
}

/**
 * Prepare the next lessons (+ the chapter map). Idempotent: an already-cached
 * page for the SAME release is skipped (no duplicate downloads); a stale
 * release re-downloads.
 */
export async function prepareLessons(): Promise<PrepareLessonsOutcome> {
  await restoreAccountMarkerIfNeeded().catch(() => undefined);
  const plan = await fetchPlan();
  if (!plan) return { ok: false, reason: 'network', lessons: [], assetsFetched: 0, assetsSkipped: 0 };
  if (plan.lessons.length === 0 && !plan.mapHref) {
    return { ok: true, reason: 'guest', lessons: [], assetsFetched: 0, assetsSkipped: 0 };
  }
  const targets: Array<LessonPlanStation | { href: string; titleFa: string; role: 'map' }> = [];
  if (plan.mapHref) targets.push({ href: plan.mapHref, titleFa: plan.mapTitle ?? '', role: 'map' });
  for (const lesson of plan.lessons) targets.push(lesson);
  return prepareTargets(plan, targets);
}

/**
 * Prepare ONE specific lesson (the MANUAL mode's per-lesson download door).
 * Refuses honestly when the station is not in the learner's current plan
 * (a locked / completed / prerequisite-unmet station is never downloadable —
 * the server-computed plan is the gate). The chapter map rides along when it
 * is not yet cached (the offline lesson path needs the map too).
 */
export async function prepareSingleLesson(
  chapterSlug: string,
  stationSlug: string,
): Promise<{ ok: boolean; reason?: 'not-in-plan' | 'network' | 'quota' | 'unknown'; lesson?: PreparedLesson }> {
  const plan = await fetchPlan();
  if (!plan) return { ok: false, reason: 'network' };
  const target = plan.lessons.find(
    (lesson) => lesson.chapterSlug === chapterSlug && lesson.stationSlug === stationSlug,
  );
  if (!target) return { ok: false, reason: 'not-in-plan' };
  const targets: Array<LessonPlanStation | { href: string; titleFa: string; role: 'map' }> = [target];
  if (plan.mapHref && !(await hasCachedPage(plan.mapHref))) {
    targets.unshift({ href: plan.mapHref, titleFa: plan.mapTitle ?? '', role: 'map' });
  }
  const outcome = await prepareTargets(plan, targets);
  const found = outcome.lessons.find((lesson) => lesson.href === target.href);
  return found ? { ok: true, lesson: found } : { ok: false, reason: outcome.reason === 'quota' ? 'quota' : 'unknown' };
}

/** The plan fetch shared by the auto engine and the manual UI. */
export async function fetchLessonPlan(): Promise<LessonPlan | null> {
  return fetchPlan();
}

async function prepareTargets(
  plan: LessonPlan,
  targets: Array<LessonPlanStation | { href: string; titleFa: string; role: 'map' }>,
): Promise<PrepareLessonsOutcome> {
  const learnerKey = resolveLearnerKey();
  const prepared: PreparedLesson[] = [];
  let assetsFetched = 0;
  let assetsSkipped = 0;
  let quotaHit = false;

  const existing = await listPreparedLessons().catch(() => [] as PreparedLesson[]);
  const byHref = new Map(existing.map((lesson) => [lesson.href, lesson]));

  for (const target of targets) {
    const prior = byHref.get(target.href);
    const priorFresh =
      prior && prior.release === plan.release && prior.learnerKey === learnerKey && (await hasCachedPage(target.href));
    const meta: PreparedLesson = {
      href: target.href,
      chapterSlug: 'chapterSlug' in target ? target.chapterSlug : (prior?.chapterSlug ?? ''),
      stationSlug: 'stationSlug' in target ? target.stationSlug : (prior?.stationSlug ?? ''),
      titleFa: target.titleFa,
      role: target.role,
      estMinutes: 'estMinutes' in target ? target.estMinutes : null,
      release: plan.release,
      learnerKey,
      preparedAt: new Date().toISOString(),
      htmlBytes: prior?.htmlBytes ?? 0,
      assetCount: prior?.assetCount ?? 0,
    };

    if (priorFresh) {
      prepared.push({ ...prior, titleFa: target.titleFa, role: target.role, release: plan.release });
      assetsSkipped += 1;
      /* RESILIENCE: the browser may evict MEDIA-CACHE entries under storage
       * pressure while the lesson pages stay. Re-run the asset pass over the
       * CACHED page's own HTML (no page download — the skip-cached check
       * makes a fully-cached lesson nearly free; anything evicted is
       * re-fetched now, so a prepared lesson keeps its audio offline). */
      try {
        const cachedHtml = await readCachedPageHtml(target.href);
        if (cachedHtml) {
          const assets = await extractPageAssets(cachedHtml);
          const outcome = await prefetchAssets([...assets.chunks, ...assets.media]);
          assetsFetched += outcome.fetched;
          assetsSkipped += outcome.skipped;
        }
      } catch {
        /* the metadata still says prepared — the page itself is cached */
      }
      continue;
    }

    const cachedPage = await cacheLessonPage(target.href);
    if (!cachedPage.ok) {
      if (cachedPage.reason === 'quota') quotaHit = true;
      continue; // honest: this lesson is simply NOT prepared
    }

    /* Chunks + media referenced by the page — one pass, skip-cached. */
    const assets = await extractPageAssets(cachedPage.html);
    const chunkOutcome = await prefetchAssets(assets.chunks);
    assetsFetched += chunkOutcome.fetched;
    assetsSkipped += chunkOutcome.skipped;
    const mediaOutcome = await prefetchAssets(assets.media);
    assetsFetched += mediaOutcome.fetched;
    assetsSkipped += mediaOutcome.skipped;

    meta.htmlBytes = cachedPage.bytes;
    meta.assetCount = assets.chunks.length + assets.media.length;
    try {
      await idbPut(LESSON_STORE, meta);
      prepared.push(meta);
    } catch {
      /* Storage refused for the catalog row — the HTML itself IS cached and
       * the offline home falls back to reading the cache directly. */
      prepared.push(meta);
    }
  }

  if (prepared.length === 0 && quotaHit) {
    return { ok: false, reason: 'quota', lessons: [], assetsFetched, assetsSkipped };
  }
  return {
    ok: prepared.length > 0,
    reason: prepared.length > 0 ? undefined : 'unknown',
    lessons: prepared,
    assetsFetched,
    assetsSkipped,
  };
}

export async function hasCachedPage(href: string): Promise<boolean> {
  try {
    if (typeof caches === 'undefined') return false;
    return (await caches.match(href, { ignoreSearch: false })) !== undefined;
  } catch {
    return false;
  }
}

/** Read a prepared page's HTML straight from the lessons cache (no network). */
export async function readCachedPageHtml(href: string): Promise<string | null> {
  try {
    if (typeof caches === 'undefined') return null;
    const res = await caches.match(href, { ignoreSearch: false });
    if (!res) return null;
    return await res.text();
  } catch {
    return null;
  }
}

/** The learner's prepared lessons (metadata), newest first.
 * Read under the SAME identity set as the sync engine (the current key +
 * this browser's pre-signup local key): a lesson prepared moments before
 * the post-login marker landed is still THIS browser's lesson. */
export async function listPreparedLessons(): Promise<PreparedLesson[]> {
  try {
    await restoreAccountMarkerIfNeeded().catch(() => undefined);
    const keys = replayableLearnerKeys();
    const all = await idbGetAll<PreparedLesson>(LESSON_STORE);
    return all
      .filter((lesson) => lesson.learnerKey && keys.includes(lesson.learnerKey))
      .sort((a, b) => (a.role === 'map' ? -1 : b.role === 'map' ? 1 : a.preparedAt.localeCompare(b.preparedAt)));
  } catch {
    return [];
  }
}

/** Remove one lesson's HTML + metadata (the explicit storage management door). */
export async function deletePreparedLesson(href: string): Promise<void> {
  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(LESSONS_CACHE_NAME);
      await cache.delete(href, { ignoreSearch: false });
    }
    await idbDelete(LESSON_STORE, href);
  } catch {
    /* best-effort — the explicit re-prepare refreshes it anyway */
  }
}

/** Remove every prepared lesson (the explicit, confirm-gated door). */
export async function deleteAllPreparedLessons(): Promise<void> {
  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(LESSONS_CACHE_NAME);
      const keys = await cache.keys();
      await Promise.all(keys.map((req) => cache.delete(req, { ignoreSearch: false })));
    }
    const { idbClear } = await import('./idb');
    await idbClear(LESSON_STORE);
  } catch {
    /* best-effort */
  }
}
