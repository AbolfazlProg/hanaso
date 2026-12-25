'use client';

/**
 * HANASO — the offline LESSON PRE-DOWNLOAD mount trigger (OFFLINE-FIRST
 * CP-1 → PROD-REMAINING CP23, 2026-12-26).
 *
 * The ENGINE now lives in `@/modules/offline/lesson-auto` (one engine, four
 * triggers — this component owns the two PAGE-LIFECYCLE beats only):
 *  - the mount beat (once per browser session, guarded in the engine);
 *  - the browser 'online' event beat.
 * The REAL lesson-completion triggers (station-runner's fresh success +
 * the walk queue's confirmed replay) live with their own flows and call
 * the engine directly — a completion is what moves the frontier, so a
 * completion is what downloads the next five lessons.
 */
import { useEffect } from 'react';

import { runAutoLessonDownload } from '@/modules/offline/lesson-auto';

export function LessonPreloader() {
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      if (!cancelled) await runAutoLessonDownload('mount');
    };
    const onOnline = () => {
      void runAutoLessonDownload('online');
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
