'use client';

/**
 * HANASO — the AUTO offline engine (FINAL-UX CP-6; CP4 2026-12-24).
 *
 * Mounted once in the root layout. When the mode is «auto» (the default):
 *  - after login, while ONLINE, it prepares the review deck WITHOUT any
 *    button press — once per browser session (a fresh session re-reads the
 *    queue, so new cards and changes land automatically);
 *  - after any pack exists, it keeps the pending queue syncing (on mount and
 *    on every 'online' event) so offline reviews reach the server the moment
 *    the network returns — in EVERY mode, because unsynced events must never
 *    be lost (turning preparation off never disables sync);
 *  - a fully successful sync retires the pack (single-use law), which makes
 *    the next auto check prepare a FRESH deck.
 * Modes manual/off: only the sync half runs; no download is ever started.
 *
 * CP4 — the retry law: a replay that leaves ops queued (server 5xx / the
 * network dropped mid-sync) is RETRIED with exponential backoff (15s → 30s
 * → 60s → 120s → 5min cap) while the page stays open and online; a success
 * resets the ladder. No forced reload on reconnect — the learner stays
 * exactly where they are. When every page is closed, the service worker's
 * Background Sync handler owns the replay instead.
 */
import { useEffect } from 'react';

import { prepareOfflinePack } from '@/modules/offline/prepare';
import { pendingReviews, refreshPendingCount, syncPendingReviews } from '@/modules/offline/reviews';
import { isAutoPreparedThisSession, markAutoPrepared, readOfflineMode } from '@/modules/offline/mode';

const BACKOFF_LADDER_MS = [15_000, 30_000, 60_000, 120_000] as const;
const BACKOFF_CAP_MS = 300_000;

export function OfflineAutoEngine() {
  useEffect(() => {
    let cancelled = false;
    let backoffStep = 0;
    let backoffTimer: number | null = null;

    const clearBackoff = () => {
      if (backoffTimer !== null) {
        window.clearTimeout(backoffTimer);
        backoffTimer = null;
      }
    };

    const scheduleBackoff = () => {
      if (cancelled || navigator.onLine === false) return;
      const delay = backoffStep < BACKOFF_LADDER_MS.length ? BACKOFF_LADDER_MS[backoffStep]! : BACKOFF_CAP_MS;
      backoffStep = Math.min(backoffStep + 1, BACKOFF_LADDER_MS.length);
      clearBackoff();
      backoffTimer = window.setTimeout(() => {
        backoffTimer = null;
        void syncPass();
      }, delay);
    };

    const syncPass = async (): Promise<void> => {
      const mode = readOfflineMode();
      /* The sync half — EVERY mode (unsynced events are never optional). */
      try {
        const pending = await pendingReviews();
        if (pending.length > 0 && navigator.onLine) {
          const result = await syncPendingReviews();
          if (cancelled) return;
          if (result.failed === 0 && result.remaining === 0 && result.sent > 0) {
            backoffStep = 0;
            clearBackoff();
            /* the pack is a consumed snapshot — retirement lets the auto
             * prepare below build a fresh deck immediately. */
            const { deleteAllPacks } = await import('@/modules/offline/reviews');
            await deleteAllPacks().catch(() => undefined);
          } else if (result.remaining > 0 && navigator.onLine) {
            /* CP4 — ops still queued while ONLINE: the server answered with
             * failures; retry on the backoff ladder (offline ops just wait
             * for the next 'online' event — the gate below handles that). */
            scheduleBackoff();
          }
        }
      } catch {
        /* storage unavailable — nothing to sync */
      }

      /* The prepare half — AUTO only, once per browser session, and the
       * session flag is EARNED BY SUCCESS: a guest visit (401) or an offline
       * attempt retries after login / on the next online page load — the
       * learner never has to press anything. */
      if (mode !== 'auto' || !navigator.onLine || isAutoPreparedThisSession()) return;
      try {
        const outcome = await prepareOfflinePack('all', 50);
        /* The flag is earned by a REAL deck (count > 0). An empty outcome —
         * a GUEST visit (the guest learner owns no cards) or «nothing due» —
         * must retry on the next load: after login the deck is real, and the
         * cost of retrying «nothing due» is one cheap read per page load. */
        if (outcome.ok && (outcome.count ?? 0) > 0) markAutoPrepared();
      } catch {
        /* the honest status lives on the review hub; a failed auto prepare
         * retries on the next session or the manual button */
      }
    };

    const onOnline = () => {
      backoffStep = 0;
      void syncPass();
    };
    const onOffline = () => {
      clearBackoff(); /* no timers while offline — the 'online' event re-arms */
    };
    /* CP4 — the service worker's Background Sync replay (the every-page-closed
     * path) flushes the queue directly; refresh the badge so the open page
     * tells the truth. */
    const onSwMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string } | null;
      if (data?.type === 'hanaso:pending-synced') void refreshPendingCount();
    };
    void syncPass();
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    navigator.serviceWorker?.addEventListener('message', onSwMessage);
    return () => {
      cancelled = true;
      clearBackoff();
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      navigator.serviceWorker?.removeEventListener('message', onSwMessage);
    };
  }, []);

  return null;
}
