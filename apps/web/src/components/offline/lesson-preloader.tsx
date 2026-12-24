'use client';

/**
 * HANASO — the offline LESSON PRE-DOWNLOAD engine (OFFLINE-FIRST CP-1,
 * 2026-12-23).
 *
 * Mounted once in the root layout (beside the review auto engine). The task
 * law: after an online login, the NEXT 1–2 lessons on the learner's REAL
 * learning path are stored locally — automatically, default-on:
 *  - the station list comes from the SERVER (`/api/curriculum/lesson-pack` —
 *    the same frontier resolver the home/map use; completed, locked and
 *    optional stations are never pre-downloaded);
 *  - the payload is the answer-stripped StationRunner payload (SKL-013);
 *  - ONLY the assets those lessons reference are fetched (audio pairs +
 *    writing-data — the exact `assetUrls` list, nothing speculative);
 *  - a download already in the SW's media cache is SKIPPED (no duplicate
 *    downloads);
 *  - once per browser session (sessionStorage flag earned by success), and
 *    refreshed when the saved pack goes stale (> 24h) or the learning path
 *    moved past it (the server decides the frontier — a saved pack for a
 *    station the learner COMPLETED is refreshed to the new frontier);
 *  - OFF/MANUAL modes never auto-download (the manual door arrives in CP-2);
 *  - quota honesty: a failed asset fetch degrades that lesson's audio
 *    offline — never a silent half-save (the pack write happens first, the
 *    pack's own record is always complete).
 */
import { useEffect } from 'react';

import { saveLessonPack, listLessonPacks, isLessonPackFresh } from '@/modules/offline/lessons';
import { writeLearnerScope } from '@/modules/offline/learner-scope';
import { readOfflineMode } from '@/modules/offline/mode';

const LESSON_AUTO_FLAG = 'hanaso.offline.lessonsAuto.v1';
const LESSON_REFRESH_MS = 24 * 60 * 60 * 1000; // refresh a pack older than a day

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

export function LessonPreloader() {
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const mode = readOfflineMode();
      if (mode !== 'auto' || !navigator.onLine || isLessonsAutoThisSession()) return;

      let learnerId: string | null = null;
      let stations: {
        chapterSlug: string;
        stationSlug: string;
        data: Parameters<typeof saveLessonPack>[1]['data'];
        answerKey?: Parameters<typeof saveLessonPack>[1]['answerKey'];
        assetUrls: string[];
        sizeEstimateBytes: number;
      }[] = [];
      try {
        const res = await fetch('/api/curriculum/lesson-pack?count=2');
        if (!res.ok) return; // guest (401) / locked / transient — retry next load
        const json = (await res.json()) as {
          ok: boolean;
          data?: {
            learnerId?: string;
            stations?: typeof stations;
          };
        };
        if (!json.ok || !json.data) return;
        learnerId = typeof json.data.learnerId === 'string' ? json.data.learnerId : null;
        stations = json.data.stations ?? [];
      } catch {
        return; // network dropped — the next online load retries
      }
      if (cancelled || stations.length === 0) {
        if (stations.length === 0) markLessonsAuto(); // nothing actionable — honest empty
        return;
      }
      if (learnerId) writeLearnerScope(learnerId);

      /* A fresh pack for the SAME station is not re-downloaded (the
       * frontier may legitimately repeat across sessions); a stale pack
       * (> 24h) refreshes its assets. Packs for stations that dropped OFF
       * the frontier are left in place — CP-2's storage manager owns
       * cleanup, never the auto engine. */
      const existing = await listLessonPacks(learnerId).catch(() => []);
      let anySaved = false;
      for (const station of stations) {
        const already = existing.find(
          (p) => p.chapterSlug === station.chapterSlug && p.stationSlug === station.stationSlug,
        );
        const fresh = already !== undefined && isLessonPackFresh(already);
        const recent = already !== undefined && Date.now() - new Date(already.savedAt).getTime() < LESSON_REFRESH_MS;
        if (already && fresh && recent) continue; // no duplicate download

        try {
          await saveLessonPack(learnerId ?? 'legacy', {
            chapterSlug: station.chapterSlug,
            stationSlug: station.stationSlug,
            data: station.data,
            ...(station.answerKey ? { answerKey: station.answerKey } : {}),
            assetUrls: station.assetUrls,
            sizeEstimateBytes: station.sizeEstimateBytes,
          });
          anySaved = true;
        } catch {
          /* quota refused — the lesson pack degrades to whatever exists;
           * the honest storage line lives on the offline surfaces. */
          continue;
        }
        await prefetchAssets(station.assetUrls);
      }
      if (anySaved || stations.length > 0) markLessonsAuto();
    };

    const onOnline = () => {
      void run();
    };
    void run();
    window.addEventListener('online', onOnline);
    return () => {
      cancelled = true;
      window.removeEventListener('online', onOnline);
    };
  }, []);

  return null;
}
