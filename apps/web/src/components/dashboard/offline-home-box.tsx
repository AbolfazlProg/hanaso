'use client';

/**
 * HANASO — the ONE offline box on Home (UX/OFFLINE/PERF/REVIEW CP-5).
 *
 * The order: «در Home یک باکس جمع‌وجور داشته باش که هر دو قابلیت را در
 * دسترس قرار دهد: مدیریت محتوای آفلاین + مرور آفلاین. هر گزینه باید
 * مستقیم به بخش خودش برود. وضعیت فعلی Offline نیز حفظ شود.»
 *
 * ONE compact card (never a duplicate manager): the two DIRECT doors
 * («مدیریت محتوای آفلاین» → /offline، «مرور آفلاین» → /review/offline)
 * + ONE honest status line — the CP-4 derivation law (syncStateOf) over the
 * REAL local facts (pending review events + queued walk events + lesson
 * packs), re-read on every sync beat + the connection events. The /offline
 * hub and the review box keep their full surfaces; this is the entry point.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CloudOff, Download, RefreshCw } from 'lucide-react';

import { fa } from '@/messages/fa';
import { listPacks, getSyncStatus, subscribeSyncStatus, pendingReviews } from '@/modules/offline/reviews';
import { listWalkEvents } from '@/modules/offline/walk-queue';
import { listLessonPacks } from '@/modules/offline/lessons';
import { syncStateOf, type SyncState } from '@/modules/offline/sync-scheduler';

interface LocalFacts {
  pendingReviews: number;
  pendingWalks: number;
  reviewPacks: number;
  lessonPacks: number;
}

export function OfflineHomeBox() {
  const [facts, setFacts] = useState<LocalFacts | null>(null);
  const [online, setOnline] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastError, setError] = useState<string | null>(null);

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
    setOnline(navigator.onLine);
    void reRead();
    const onOnline = () => {
      setOnline(true);
      void reRead();
    };
    const onOffline = () => {
      setOnline(false);
    };
    /* the CP-4 beats: every sync pass + the SW worker replay re-read the facts */
    const onSyncBeat = () => {
      const status = getSyncStatus();
      setSyncing(status.syncing);
      setError(status.lastError);
      void reRead();
    };
    const unsubscribe = subscribeSyncStatus((status) => {
      setSyncing(status.syncing);
      setError(status.lastError);
    });
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('hanaso:offline-sync', onSyncBeat);
    return () => {
      unsubscribe();
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('hanaso:offline-sync', onSyncBeat);
    };
  }, []);

  const pendingTotal = facts ? facts.pendingReviews + facts.pendingWalks : 0;
  const state: SyncState = syncStateOf({ online, pending: pendingTotal, syncing, lastError });
  const hasAnyOfflineContent = facts !== null && (facts.reviewPacks > 0 || facts.lessonPacks > 0);

  const statusLine =
    state === 'offline'
      ? fa.offlineHome.stateOffline(pendingTotal)
      : state === 'syncing'
        ? fa.offlineHome.stateSyncing
        : state === 'error'
          ? fa.offlineHome.stateError(pendingTotal)
          : state === 'pending'
            ? fa.offlineHome.statePending(pendingTotal)
            : hasAnyOfflineContent
              ? fa.offlineHome.stateSynced
              : fa.offlineHome.stateNothing;

  return (
    <section
      aria-label={fa.offlineHome.title}
      data-offline-home-box
      data-offline-state={state}
      className="rounded-md border-2 border-ink-faint bg-card p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-indigo-wash text-indigo">
            <CloudOff aria-hidden className="size-4.5" />
          </span>
          <h2 className="text-h3 font-black text-ink">{fa.offlineHome.title}</h2>
        </div>
        {/* ONE honest status line — the CP-4 derivation law, never a spin */}
        <p
          role="status"
          className={[
            'text-small leading-[var(--leading-fa)]',
            state === 'error'
              ? 'font-bold text-warning'
              : state === 'offline' || state === 'pending'
                ? 'font-bold text-ink'
                : 'text-ink-soft',
          ].join(' ')}
        >
          {statusLine}
        </p>
      </div>

      {/* the two DIRECT doors — one row, compact */}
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
