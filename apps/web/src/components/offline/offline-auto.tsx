'use client';

/**
 * HANASO — the AUTO offline engine (FINAL-UX CP-6; OFFLINE-FIRST CP-2 adds
 * the mode reconcile pass).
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
 * CP-2 — the reconcile pass rides the same mount/online moments (cheap by
 * law — zero network when there is nothing to do): a mode change made while
 * OFFLINE is flushed to the server the moment the network returns, and a
 * FRESH device adopts the server-persisted mode (G11).
 */
import { useEffect } from 'react';

import { prepareOfflinePack } from '@/modules/offline/prepare';
import { pendingReviews, syncPendingReviews } from '@/modules/offline/reviews';
import { syncWalkEvents } from '@/modules/offline/walk-queue';
import { markServerReachable, markServerUnreachable } from '@/modules/connection/health';
import {
  isAutoPreparedThisSession,
  markAutoPrepared,
  readOfflineMode,
  reconcileOfflineMode,
} from '@/modules/offline/mode';

export function OfflineAutoEngine() {
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const mode = readOfflineMode();

      /* CP-2 — the mode reconcile pass (every mode, every mount/online): an
       * offline mode change reaches the server; a fresh device adopts the
       * server copy. Zero network when neither is pending. */
      if (navigator.onLine) {
        await reconcileOfflineMode().catch(() => undefined);
        if (cancelled) return;
      }

      /* The sync half — EVERY mode (unsynced events are never optional). */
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

      /* CP-3 — the WALK half of the sync (EVERY mode, after the review
       * half): the offline lesson events (progress anchors + the walk
       * completion) replay through the same engine moment. Chronological,
       * learner-scoped, idempotent server-side (upserts + `already: true`);
       * a registered completion clears its walk snapshot; a structured 409
       * marks the event refused (kept, never re-fired). */
      if (navigator.onLine) {
        const walkResult = await syncWalkEvents().catch(() => null);
        if (cancelled) return;
        /* CP-4 — the engine's own results are FREE connection evidence:
         * a fully-failed replay (every event failed) means the server is
         * unreachable; any delivered event means it is reachable. The
         * header dot updates without a single probe. */
        if (walkResult && (walkResult.sent > 0 || walkResult.refused > 0)) markServerReachable();
        else if (walkResult && walkResult.failed > 0 && walkResult.sent === 0 && walkResult.refused === 0) {
          markServerUnreachable();
        }
      }

      /* CP-4 — the sync-done ping: the status dot's pending-sync count
       * refreshes the moment a sync pass finishes (the review store only
       * notifies its own axis; the walk half needed a shared beat). */
      try {
        window.dispatchEvent(new CustomEvent('hanaso:offline-sync'));
      } catch {
        /* no CustomEvent — the next connection change re-reads */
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
