/**
 * HANASO — the auto LESSON pre-download ENGINE (OFFLINE-FIRST CP-1 →
 * PROD-REMAINING CP23, 2026-12-26).
 *
 * The owner's law: the learner can have at least FIVE future lessons ready
 * offline, and the auto engine downloads them in the REAL learning-path
 * order — triggered by a REAL lesson completion, not just a page entry.
 *
 * ONE engine, FOUR triggers (the same dedupe laws for all):
 *  - `mount`/`online` — the preloader component's beats, once per browser
 *    session (sessionStorage flag earned by a successful run);
 *  - `completion` — station-runner's finishSession FRESH success (the
 *    frontier moved: the just-completed station leaves the path, the fifth
 *    station ahead joins it);
 *  - `walk-sync` — the offline walk queue's replay just confirmed a
 *    `complete` event server-side (the offline completion finally landed —
 *    the server's frontier moved exactly now, so the download follows it).
 *    The completion-family triggers BYPASS the once-per-session flag (the
 *    frontier legitimately moved within the same session) but are
 *    throttled (60s) so a multi-completion sync burst fires ONE pass.
 *
 * The capacity + priority laws:
 *  - `AUTO_LESSON_COUNT = 5` — the pack API's count (walk order from the
 *    first incomplete station, locked ones included — the API owns that
 *    law, CP23);
 *  - NO duplicate downloads — a fresh (< 24h) pack for the same station is
 *    skipped, and the SW media cache is checked asset-by-asset;
 *  - quota priority — the path order IS the priority: a quota refusal stops
 *    the loop (the first lessons on the path stay; later ones are not
 *    thrashed against a full disk). Pending events and saved packs are
 *    NEVER touched by this engine (the storage manager owns cleanup);
 *  - the mode gate — off/manual never auto-download (the manual door is
 *    the learner's explicit choice).
 */
import { saveLessonPack, listLessonPacks, isLessonPackFresh } from './lessons';
import { writeLearnerScope } from './learner-scope';
import { readOfflineMode } from './mode';

export const AUTO_LESSON_COUNT = 5;

const LESSON_AUTO_FLAG = 'hanaso.offline.lessonsAuto.v1';
/** Refresh a pack older than a day (the freshness half of the dedupe law). */
export const LESSON_REFRESH_MS = 24 * 60 * 60 * 1000;
/** The completion-family throttle — one pass per window, never a hammer. */
const COMPLETION_THROTTLE_MS = 60 * 1000;

export type AutoLessonTrigger = 'mount' | 'online' | 'completion' | 'walk-sync';

export interface AutoLessonRun {
  /** Whether a pass actually ran (mode/guard/lock can skip it). */
  ran: boolean;
  skippedBy: 'mode' | 'session' | 'throttle' | 'lock' | 'offline' | 'none';
  /** Stations in the server's frontier payload. */
  offered: number;
  /** Packs newly saved this pass. */
  saved: number;
  /** Fresh packs skipped by the dedupe law. */
  deduped: number;
  /** The pass stopped early on a storage-quota refusal. */
  quotaStopped: boolean;
}

const IDLE: AutoLessonRun = { ran: false, skippedBy: 'none', offered: 0, saved: 0, deduped: 0, quotaStopped: false };

function isLessonsAutoThisSession(): boolean {
  try {
    if (typeof window === 'undefined') return true;
    return window.sessionStorage.getItem(LESSON_AUTO_FLAG) === '1';
  } catch {
    return true;
  }
}

function markLessonsAuto(): void {
  try {
    if (typeof window !== 'undefined') window.sessionStorage.setItem(LESSON_AUTO_FLAG, '1');
  } catch {
    /* blocked storage — the freshness check still dedupes */
  }
}

/** Test hook — reset the session guard between cases. */
export function resetLessonsAutoSession(): void {
  try {
    if (typeof window !== 'undefined') window.sessionStorage.removeItem(LESSON_AUTO_FLAG);
  } catch {
    /* same law */
  }
}

function isQuotaError(err: unknown): boolean {
  const name = (err as { name?: string })?.name ?? '';
  const message = String((err as Error)?.message ?? '');
  return name === 'QuotaExceededError' || /quota/i.test(message);
}

/** Fetch only what is NOT already in the cache (the prepare law's twin). */
async function prefetchAssets(urls: string[]): Promise<{ skipped: number; fetched: number }> {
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
      /* offline already / storage refused — that lesson's asset degrades
       * honestly offline; the pack record itself is already complete. */
    }
  }
  return { skipped, fetched };
}

interface PackStation {
  chapterSlug: string;
  stationSlug: string;
  data: Parameters<typeof saveLessonPack>[1]['data'];
  answerKey?: Parameters<typeof saveLessonPack>[1]['answerKey'];
  assetUrls: string[];
  sizeEstimateBytes: number;
}

let running = false;
let lastCompletionPass = 0;

/** Test hook — reset the throttle + lock between cases (module state is
 * otherwise intentionally sticky across the app's lifetime). */
export function resetAutoEngineForTests(): void {
  running = false;
  lastCompletionPass = 0;
}

/**
 * The ONE auto-download pass. NEVER throws — every failure is an honest
 * skip; the next trigger retries.
 */
export async function runAutoLessonDownload(trigger: AutoLessonTrigger): Promise<AutoLessonRun> {
  /* the mode gate — off/manual never auto-download */
  if (readOfflineMode() !== 'auto') {
    return { ...IDLE, skippedBy: 'mode' };
  }
  /* the completion-family bypasses the session flag (the frontier moved);
   * the mount/online family is once per browser session. */
  if ((trigger === 'mount' || trigger === 'online') && isLessonsAutoThisSession()) {
    return { ...IDLE, skippedBy: 'session' };
  }
  /* the completion-family throttle — one pass per window */
  if (
    (trigger === 'completion' || trigger === 'walk-sync') &&
    Date.now() - lastCompletionPass < COMPLETION_THROTTLE_MS
  ) {
    return { ...IDLE, skippedBy: 'throttle' };
  }
  /* the single-flight lock — two triggers must never run the same pass */
  if (running) {
    return { ...IDLE, skippedBy: 'lock' };
  }
  /* the honest connectivity floor — a dead network is not an error to
   * retry here; the next online beat owns it */
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { ...IDLE, skippedBy: 'offline' };
  }

  running = true;
  if (trigger === 'completion' || trigger === 'walk-sync') lastCompletionPass = Date.now();
  try {
    let learnerId: string | null = null;
    let stations: PackStation[] = [];
    try {
      const res = await fetch(`/api/curriculum/lesson-pack?count=${AUTO_LESSON_COUNT}`);
      if (!res.ok) return { ...IDLE }; // guest (401) / locked / transient — the next beat retries
      const json = (await res.json()) as { ok: boolean; data?: { learnerId?: string; stations?: PackStation[] } };
      if (!json.ok || !json.data) return { ...IDLE };
      learnerId = typeof json.data.learnerId === 'string' ? json.data.learnerId : null;
      stations = json.data.stations ?? [];
    } catch {
      return { ...IDLE }; // network dropped — the next online load retries
    }
    if (learnerId) writeLearnerScope(learnerId);

    /* The dedupe law (no duplicate downloads): a FRESH pack for the SAME
     * station is never re-downloaded; a stale one (> 24h) refreshes. The
     * frontier may legitimately repeat across passes. */
    const existing = await listLessonPacks(learnerId).catch(() => []);
    let saved = 0;
    let deduped = 0;
    let quotaStopped = false;
    for (const station of stations) {
      const already = existing.find(
        (p) => p.chapterSlug === station.chapterSlug && p.stationSlug === station.stationSlug,
      );
      const fresh = already !== undefined && isLessonPackFresh(already);
      const recent = already !== undefined && Date.now() - new Date(already.savedAt).getTime() < LESSON_REFRESH_MS;
      if (already && fresh && recent) {
        deduped += 1;
        continue;
      }
      try {
        await saveLessonPack(learnerId ?? 'legacy', {
          chapterSlug: station.chapterSlug,
          stationSlug: station.stationSlug,
          data: station.data,
          ...(station.answerKey ? { answerKey: station.answerKey } : {}),
          assetUrls: station.assetUrls,
          sizeEstimateBytes: station.sizeEstimateBytes,
        });
        saved += 1;
      } catch (err) {
        /* quota priority — the path order is the priority: stop the pass,
         * keep what landed, never thrash a full disk. */
        if (isQuotaError(err)) {
          quotaStopped = true;
          break;
        }
        continue; // a non-quota failure degrades that lesson only
      }
      await prefetchAssets(station.assetUrls);
    }
    /* the session flag is earned by a COMPLETED pass (any outcome) —
     * repeated mounts never re-fetch within the session. */
    markLessonsAuto();
    return { ran: true, skippedBy: 'none', offered: stations.length, saved, deduped, quotaStopped };
  } finally {
    running = false;
  }
}
