'use client';

/**
 * HANASO — the AUTO offline engine (FINAL-UX CP-6; OFFLINE-FIRST CP-2 adds
 * the mode reconcile pass; UX/OFFLINE/PERF/REVIEW CP-4 adds the three-trigger
 * sync architecture).
 *
 * Mounted once in the root layout. When the mode is «auto» (the default):
 *  - after login, while ONLINE, it prepares the review deck WITHOUT any
 *    button press — once per browser session (a fresh session re-reads the
 *    queue, so new cards and changes land automatically);
 *  - after any pack exists, it keeps the pending queue syncing so offline
 *    reviews + lesson walks reach the server the moment the network returns
 *    — in EVERY mode, because unsynced events must never be lost (turning
 *    preparation off never disables sync);
 *  - a fully successful sync retires the pack (single-use law), which makes
 *    the next auto check prepare a FRESH deck.
 * Modes manual/off: only the sync half runs; no download is ever started.
 *
 * CP-2 — the reconcile pass rides the same mount/online moments (cheap by
 * law — zero network when there is nothing to do): a mode change made while
 * OFFLINE is flushed to the server the moment the network returns, and a
 * FRESH device adopts the server-persisted mode (G11).
 *
 * CP-4 — the THREE TRIGGERS (one architecture):
 *  1. mount + the browser 'online' event (the standing triggers);
 *  2. the FOREGROUND BACKOFF ladder (15s→30s→60s→120s→300s→600s→900s cap)
 *     armed after a pass that still has failures while online, reset on a
 *     full success;
 *  3. visibility/focus — a long-lived tab retries when the learner returns
 *     (throttled ≥30s).
 * Background Sync (the tag registered by sync-scheduler on every enqueue)
 * covers the CLOSED-page path — the SW-side replay (sw.js v13) sends the
 * same idempotent keys, so a concurrent double replay never double-records.
 * The engine also listens for the SW's `hanaso:pending-synced` message and
 * re-reads the honest pending count the moment the worker replays.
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
import { armSyncBackoff, clearSyncBackoff, wireVisibilityRetry } from '@/modules/offline/sync-scheduler';
import { notify } from '@/modules/notifications/emit';
import { clientLocalDayKey } from '@/modules/notifications/local-time';
import { fa } from '@/messages/fa';

export function OfflineAutoEngine() {
  useEffect(() => {
    let cancelled = false;
    let passRunning = false;
    /* POST-RELEASE CP13 — the sync notification state: a failure is
     * announced ONCE per local day (the backoff ladder retries silently);
     * the recovery is announced once per shown failure. */
    let syncFailureShown = false;

    /** The one sync pass — reviews + walks + the health evidence + the beat. */
    const runSyncPass = async (): Promise<{ failed: boolean; active: boolean }> => {
      let anyActivity = false;
      let anyFailure = false;

      /* The review half — EVERY mode (unsynced events are never optional). */
      try {
        const pending = await pendingReviews();
        if (pending.length > 0 && navigator.onLine) {
          anyActivity = true;
          const result = await syncPendingReviews();
          if (cancelled) return { failed: false, active: true };
          if (result.failed === 0 && result.remaining === 0 && result.sent > 0) {
            /* the pack is a consumed snapshot — retirement lets the auto
             * prepare below build a fresh deck immediately. */
            const { deleteAllPacks } = await import('@/modules/offline/reviews');
            await deleteAllPacks().catch(() => undefined);
          }
          if (result.failed > 0) anyFailure = true;
          if (result.sent > 0) anyActivity = true;
        }
      } catch {
        /* storage unavailable — nothing to sync */
      }

      /* The WALK half (EVERY mode, after the review half): the offline
       * lesson events (progress anchors + graded answers + the completion)
       * replay through the same engine moment. Chronological,
       * learner-scoped, idempotent server-side (upserts + `already: true` +
       * the 0026 dedupe table); a registered completion clears its walk
       * snapshot; a structured 409 marks the event refused (kept, never
       * re-fired). */
      if (navigator.onLine) {
        const walkResult = await syncWalkEvents().catch(() => null);
        if (cancelled) return { failed: false, active: true };
        /* the engine's own results are FREE connection evidence: a
         * fully-failed replay means the server is unreachable; any delivered
         * event means it is reachable. The header dot updates without a probe. */
        if (walkResult && (walkResult.sent > 0 || walkResult.refused > 0)) markServerReachable();
        else if (walkResult && walkResult.failed > 0 && walkResult.sent === 0 && walkResult.refused === 0) {
          markServerUnreachable();
        }
        if (walkResult && walkResult.remaining > 0) anyFailure = walkResult.failed > 0 || anyFailure;
        if (walkResult && (walkResult.sent > 0 || walkResult.refused > 0)) anyActivity = true;
      }

      /* The sync-done beat: the status dot's pending-sync count refreshes
       * the moment a sync pass finishes (both halves share it). */
      try {
        window.dispatchEvent(new CustomEvent('hanaso:offline-sync'));
      } catch {
        /* no CustomEvent — the next connection change re-reads */
      }
      return { failed: anyFailure, active: anyActivity };
    };

    const run = async () => {
      if (passRunning) return; // one pass at a time — the triggers queue up
      passRunning = true;
      try {
        const mode = readOfflineMode();

        /* CP-2 — the mode reconcile pass (every mode, every mount/online):
         * an offline mode change reaches the server; a fresh device adopts
         * the server copy. Zero network when neither is pending. */
        if (navigator.onLine) {
          await reconcileOfflineMode().catch(() => undefined);
          if (cancelled) return;
        }

        /* CP-4 — the sync pass; the backoff ladder arms ONLY on a pass that
         * still has failures while online (a full success resets it — the
         * next failure starts from the first step again). */
        const pass = await runSyncPass();
        if (cancelled) return;
        if (pass.failed && navigator.onLine) armSyncBackoff(() => void run());
        else clearSyncBackoff();

        /* POST-RELEASE CP13 — the sync track's honest voice: a pass that
         * still fails while ONLINE is the server-side trouble worth one
         * notification per local day (never per backoff step — the ladder
         * is the retry, not a drumbeat); a full recovery after a shown
         * failure closes the loop once. A pass that fails while OFFLINE is
         * not an error at all (the offline law) — no notification. */
        if (pass.failed && navigator.onLine) {
          const dayKey = clientLocalDayKey();
          notify({
            category: 'sync',
            title: fa.inAppNotifications.syncFailTitle,
            body: fa.inAppNotifications.syncFailBody,
            dedupe: { key: 'sync-fail', scope: 'day', dayKey },
          });
          syncFailureShown = true;
        } else if (!pass.failed && syncFailureShown) {
          syncFailureShown = false;
          notify({
            category: 'sync',
            tone: 'success',
            title: fa.inAppNotifications.syncRecoveredTitle,
            body: fa.inAppNotifications.syncRecoveredBody,
            dedupe: { key: 'sync-recovered', scope: 'session', dayKey: clientLocalDayKey() },
          });
        }

        /* The prepare half — AUTO only, once per browser session, and the
         * session flag is EARNED BY SUCCESS: a guest visit (401) or an
         * offline attempt retries after login / on the next online page
         * load — the learner never has to press anything. */
        if (mode !== 'auto' || !navigator.onLine || isAutoPreparedThisSession()) return;
        try {
          const outcome = await prepareOfflinePack('all', 50);
          /* The flag is earned by a REAL deck (count > 0). An empty outcome
           * — a GUEST visit (the guest learner owns no cards) or «nothing
           * due» — must retry on the next load: after login the deck is
           * real, and the cost of retrying «nothing due» is one cheap read
           * per page load. */
          if (outcome.ok && (outcome.count ?? 0) > 0) markAutoPrepared();
        } catch {
          /* the honest status lives on the review hub; a failed auto
           * prepare retries on the next session or the manual button */
        }
      } finally {
        passRunning = false;
      }
    };
    const onOnline = () => {
      void run();
    };
    /* CP-4 trigger 3 — visibility/focus (throttled inside wireVisibilityRetry). */
    const unwireVisibility = wireVisibilityRetry(() => void run());
    /* CP-4 — the SW-side BG replay's done message: re-read the honest counts
     * (the worker may have replayed while this page was backgrounded). */
    const onSwMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string } | null;
      if (data?.type === 'hanaso:pending-synced') {
        try {
          window.dispatchEvent(new CustomEvent('hanaso:offline-sync'));
        } catch {
          /* the next connection change re-reads */
        }
      }
    };
    navigator.serviceWorker?.addEventListener('message', onSwMessage);

    void run();
    window.addEventListener('online', onOnline);
    return () => {
      cancelled = true;
      window.removeEventListener('online', onOnline);
      unwireVisibility();
      navigator.serviceWorker?.removeEventListener('message', onSwMessage);
    };
  }, []);

  return null;
}
