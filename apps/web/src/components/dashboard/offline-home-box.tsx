'use client';

/**
 * HANASO — the offline lifeline box on Home (UX/OFFLINE/PERF/REVIEW CP-5 →
 * PROD-REMAINING CP22, 2026-12-26 — the owner's binding correction).
 *
 * THE LAW (this wave, decisive): when the user is online with a REAL server
 * connection, the ENTIRE offline box is REMOVED from Home — not hidden with
 * CSS, not an empty card, zero DOM footprint. The box exists ONLY when the
 * connection to HANASO is genuinely lost:
 *  - the truth source is the connection module (OFFLINE-FIRST CP-4) — the
 *    REAL health probe + the engine's own evidence, never navigator.onLine
 *    alone and never a click on anything;
 *  - `offline` (the browser reports no network) and `unreachable` (the
 *    server probe failed — the site cannot sync) both mean genuinely
 *    offline: the offline capabilities are the lifeline, the box shows;
 *  - `online` (the server ANSWERED) → no box, by law. `unknown`/`reconnecting`
 *    (no evidence of loss yet) → no box either: the box only ever appears
 *    on EVIDENCE that the connection is gone — it never flashes on load;
 *  - NOTHING in this box (or anywhere) fakes an offline state on click.
 *    The mode segmented control on the review page is a PREPARATION choice,
 *    never a connection cut.
 *
 * What shows when the connection is genuinely lost: the essential offline
 * interface — the honest status line (offline vs server-unreachable copy,
 * the pending count) + the two DIRECT doors (مدیریت محتوای آفلاین → /offline،
 * مرور آفلاین → /review/offline). The sync engine keeps running in every
 * state (its beats re-read the facts).
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CloudOff, Download, RefreshCw } from 'lucide-react';

import { fa } from '@/messages/fa';
import { listPacks, getSyncStatus, subscribeSyncStatus, pendingReviews } from '@/modules/offline/reviews';
import { listWalkEvents } from '@/modules/offline/walk-queue';
import { listLessonPacks } from '@/modules/offline/lessons';
import {
  getConnectionStatus,
  subscribeConnectionStatus,
  type ConnectionStatus,
} from '@/modules/connection/health';

interface LocalFacts {
  pendingReviews: number;
  pendingWalks: number;
  reviewPacks: number;
  lessonPacks: number;
}

export function OfflineHomeBox() {
  /* the REAL connection truth — the health module's probe + engine evidence */
  const [connection, setConnection] = useState<ConnectionStatus>(getConnectionStatus);
  const [facts, setFacts] = useState<LocalFacts | null>(null);
  const [syncing, setSyncing] = useState(false);

  const reRead = async () => {
    try {
      const [reviews, walks, packs, lessons] = await Promise.all([
        pendingReviews(),
        listWalkEvents(),
        listPacks(),
        listLessonPacks(),
      ]);
      setFacts({
        pendingReviews: reviews.length,
        pendingWalks: walks.filter((w) => w.status !== 'refused').length,
        reviewPacks: packs.length,
        lessonPacks: lessons.length,
      });
    } catch {
      /* storage unavailable — the card keeps the last honest read */
    }
  };

  useEffect(() => {
    /* the CP-4 connection law: subscribe mounts the REAL probe; the box only
     * ever renders on evidence of a LOST connection (offline/unreachable). */
    const unsubscribeConnection = subscribeConnectionStatus(setConnection);
    void reRead();
    const onSyncBeat = () => {
      const status = getSyncStatus();
      setSyncing(status.syncing);
      void reRead();
    };
    const unsubscribe = subscribeSyncStatus((status) => {
      setSyncing(status.syncing);
    });
    window.addEventListener('hanaso:offline-sync', onSyncBeat);
    return () => {
      unsubscribeConnection();
      unsubscribe();
      window.removeEventListener('hanaso:offline-sync', onSyncBeat);
    };
  }, []);

  /* THE LAW — the box exists in the DOM ONLY when the connection to the
   * server is genuinely lost. online / unknown / reconnecting → NOTHING. */
  const offline = connection.state === 'offline' || connection.state === 'unreachable';
  if (!offline) return null;

  const pendingTotal = facts ? facts.pendingReviews + facts.pendingWalks : 0;
  const hasAnyOfflineContent = facts !== null && (facts.reviewPacks > 0 || facts.lessonPacks > 0);

  /* the honest status line — the server-unreachable case never masquerades
   * as a plain «no internet» (the CP-4 connection vocabulary). */
  const statusLine =
    connection.state === 'unreachable'
      ? pendingTotal > 0
        ? fa.offlineHome.stateServerPending(pendingTotal)
        : fa.offlineHome.stateServerLost
      : pendingTotal > 0
        ? fa.offlineHome.stateOffline(pendingTotal)
        : syncing
          ? fa.offlineHome.stateSyncing
          : hasAnyOfflineContent
            ? fa.offlineHome.stateOfflineIdle
            : fa.offlineHome.stateOfflineNothing;

  return (
    <section
      aria-label={fa.offlineHome.title}
      data-offline-home-box
      data-offline-connection={connection.state}
      className="rounded-md border-2 border-ink-faint bg-card p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-indigo-wash text-indigo">
            <CloudOff aria-hidden className="size-4.5" />
          </span>
          <h2 className="text-h3 font-black text-ink">{fa.offlineHome.title}</h2>
        </div>
        <p
          role="status"
          className="text-small leading-[var(--leading-fa)] font-bold text-ink"
          data-offline-status
        >
          {statusLine}
        </p>
      </div>

      {/* the two DIRECT doors — the essential offline interface, one row */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <Link
          href="/offline"
          className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-ink-faint bg-paper px-4 text-small font-bold text-ink transition-colors hover:border-indigo hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        >
          <span className="flex items-center gap-2">
            <Download aria-hidden className="size-4 text-indigo" />
            {fa.offlineHome.manageCta}
          </span>
          <ArrowLeft aria-hidden className="size-4 text-ink-faint" />
        </Link>
        <Link
          href="/review/offline"
          className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-ink-faint bg-paper px-4 text-small font-bold text-ink transition-colors hover:border-indigo hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        >
          <span className="flex items-center gap-2">
            <RefreshCw aria-hidden className="size-4 text-indigo" />
            {fa.offlineHome.reviewCta}
          </span>
          <ArrowLeft aria-hidden className="size-4 text-ink-faint" />
        </Link>
      </div>
    </section>
  );
}
