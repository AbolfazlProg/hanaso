'use client';

/**
 * HANASO — the AUTO offline engine (FINAL-UX CP-6; OFFLINE-FIRST CP-1 — the
 * lesson half, 2026-12-23).
 *
 * Mounted once in the root layout. When the mode is «auto» (the default):
 *  - after login, while ONLINE, it prepares the review deck WITHOUT any
 *    button press — once per browser session (a fresh session re-reads the
 *    queue, so new cards and changes land automatically);
 *  - OFFLINE-FIRST CP-1: it ALSO prepares the next TWO lessons (+ the
 *    chapter map) the same way — the plan endpoint resolves the real
 *    learning path, so a locked lesson is never offered and a completed one
 *    is never re-downloaded;
 *  - after any pack exists, it keeps the pending queue syncing (on mount,
 *    on every 'online' event, and on every route change) so offline reviews
 *    reach the server the moment the network returns — in EVERY mode,
 *    because unsynced events must never be lost (turning preparation off
 *    never disables sync);
 *  - a fully successful sync retires the review pack (single-use law), which
 *    makes the next auto check prepare a FRESH deck.
 * Modes manual/off: only the sync half runs; no download is ever started.
 *
 * ROUTE-CHANGE re-run (OFFLINE-FIRST CP-1): a login (or logout) is a SOFT
 * navigation — the engine stays mounted and its identity changed under it.
 * The engine re-runs on pathname changes; the session flag and the
 * once-per-session auto-prepare law still prevent repeat-download storms.
 */
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

import { prepareOfflinePack } from '@/modules/offline/prepare';
import { pendingReviews, syncPendingReviews } from '@/modules/offline/reviews';
import {
  isAutoPreparedThisSession,
  markAutoPrepared,
  readOfflineManualSync,
  readOfflineMode,
} from '@/modules/offline/mode';
import { prepareLessons } from '@/modules/offline/lessons';
import { ensureAccountMarkerChecked } from '@/modules/offline/account';

export function OfflineAutoEngine() {
  const pathname = usePathname();
  const ranForPathRef = useRef<string | null>(null);

  useEffect(() => {
    /* A re-run per pathname (soft navigations included); the same pathname
     * (remounts, hmr) never double-runs. */
    if (ranForPathRef.current === pathname) return;
    ranForPathRef.current = pathname;

    let cancelled = false;

    const run = async () => {
      /* The identity FIRST: the shared marker check resolves before anything
       * stamps a learnerKey (the login race — a lesson prepared before the
       * post-login marker lands would carry the guest key). */
      await ensureAccountMarkerChecked().catch(() => undefined);
      const mode = readOfflineMode();
      /* The sync half — EVERY mode (unsynced events are never optional)…
       * EXCEPT the explicit manual-sync opt-in (OFFLINE-FIRST CP-2): the
       * learner chose to send ONLY from the sync button. The events stay
       * queued and safe; nothing is lost — only the automatic send waits. */
      if (!readOfflineManualSync()) {
        try {
          const pending = await pendingReviews();
          if (pending.length > 0 && navigator.onLine) {
            const result = await syncPendingReviews();
            if (cancelled) return;
            if (result.failed === 0 && result.remaining === 0 && result.sent > 0) {
              /* the pack is a consumed snapshot — retirement lets the auto
               * prepare below build a fresh deck immediately. */
              const { deleteAllPacks } = await import('@/modules/offline/reviews');
              await deleteAllPacks().catch(() => undefined);
            }
          }
        } catch {
          /* storage unavailable — nothing to sync */
        }
      }

      /* The prepare half — AUTO only, once per browser session, and the
       * session flag is EARNED BY SUCCESS: a guest visit (empty plan) or an
       * offline attempt retries after login / on the next online page load —
       * the learner never has to press anything. */
      if (mode !== 'auto' || !navigator.onLine || isAutoPreparedThisSession()) return;
      let earned = false;
      try {
        const outcome = await prepareOfflinePack('all', 50);
        /* The flag is earned by a REAL deck (count > 0). An empty outcome —
         * a GUEST visit (the guest learner owns no cards) or «nothing due» —
         * must retry on the next load: after login the deck is real, and the
         * cost of retrying «nothing due» is one cheap read per page load. */
        if (outcome.ok && (outcome.count ?? 0) > 0) earned = true;
      } catch {
        /* the honest status lives on the review hub; a failed auto prepare
         * retries on the next session or the manual button */
      }
      /* OFFLINE-FIRST CP-1 — the lesson half: the next two lessons + the
       * map, prepared under the same auto law (idempotent, skip-cached,
       * release-stamped). A quota failure degrades honestly (the review
       * deck's priority is the essential content). */
      try {
        const lessons = await prepareLessons();
        if (lessons.ok && lessons.lessons.length > 0) earned = true;
      } catch {
        /* offline box shows the honest state; retries next session */
      }
      if (earned) markAutoPrepared();
    };

    const onOnline = () => {
      ranForPathRef.current = null; // the online event re-runs the whole check
      void run();
    };
    void run();
    window.addEventListener('online', onOnline);
    return () => {
      cancelled = true;
      window.removeEventListener('online', onOnline);
    };
  }, [pathname]);

  return null;
}
