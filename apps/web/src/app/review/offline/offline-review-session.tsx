'use client';

/**
 * HANASO — the offline review session (Phase-3 CP-2).
 *
 * Renders the SAME mixed-session runner over a pack prepared online:
 *  - the pack is the SAME session view (same card DTOs, same adaptive order);
 *  - ratings go through `offlineFetch` → the local pending queue (same
 *    clientReviewId), so nothing is lost when the browser closes;
 *  - the server pointer/reveal POSTs are skipped (offline prop);
 *  - on reconnect the queue replays; a fully-synced pack is retired (a
 *    snapshot must never be re-reviewed after the server graded it).
 */
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';

import { fa } from '@/messages/fa';
import { AllReviewRunner } from '@/app/review/all/all-review-runner';
import {
  deleteAllPacks,
  listPacks,
  refreshPendingCount,
  savePack,
  subscribeSyncStatus,
  syncPendingReviews,
} from '@/modules/offline/reviews';
import {
  syncStateOf,
  type OfflineReviewPack,
  type SyncResult,
  type SyncState,
  type SyncStatus,
} from '@/modules/offline/types';

type LoadState = 'loading' | 'ready' | 'empty' | 'synced' | 'error';

/* CP4 — the 5-state chip's honest fa labels. */
const SYNC_STATE_LABEL: Record<SyncState, string> = {
  idle: '—',
  pending: 'در انتظار همگام‌سازی',
  syncing: 'در حال همگام‌سازی…',
  failed: 'همگام‌سازی ناموفق بود؛ دوباره تلاش می‌شود',
  synced: 'همه‌چیز ثبت شده است',
};

export function OfflineReviewSession() {
  const [state, setState] = useState<LoadState>('loading');
  const [packs, setPacks] = useState<OfflineReviewPack[]>([]);
  const [pack, setPack] = useState<OfflineReviewPack | null>(null);
  const [status, setStatus] = useState<SyncStatus>({ pending: 0, syncing: false, lastError: null, lastSyncAt: null });
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<SyncResult | null>(null);
  const [online, setOnline] = useState(true);

  const choose = useCallback((found: OfflineReviewPack[]) => {
    setPacks(found);
    setPack(found[0] ?? null);
    setState(found.length > 0 ? 'ready' : 'empty');
  }, []);

  /* CP4 — persist the deck's position into the pack record (the offline
   * session is the local queue; a refresh resumes the SAME card). */
  const persistPosition = useCallback((index: number) => {
    setPack((current) => {
      if (!current) return current;
      const next = { ...current, position: Math.min(index, current.entries.length) };
      void savePack(next).catch(() => undefined);
      return next;
    });
  }, []);

  const syncAndRetire = useCallback(async () => {
    setSyncing(true);
    try {
      const result = await syncPendingReviews();
      setSyncResult(result);
      if (result.failed === 0 && result.remaining === 0 && result.sent > 0) {
        await deleteAllPacks();
        setPacks([]);
        setPack(null);
        setState('synced');
      }
    } finally {
      setSyncing(false);
      void refreshPendingCount();
    }
  }, []);

  useEffect(() => {
    let alive = true;
    void (async () => {
      try {
        const [found, pending] = await Promise.all([listPacks(), refreshPendingCount()]);
        if (!alive) return;
        if (pending > 0 && navigator.onLine) {
          const result = await syncPendingReviews();
          if (!alive) return;
          setSyncResult(result);
          if (result.failed === 0 && result.remaining === 0 && result.sent > 0) {
            await deleteAllPacks();
            if (alive) setState('synced');
            return;
          }
        }
        const fresh = pending > 0 ? found : await listPacks();
        if (!alive) return;
        choose(fresh);
      } catch {
        if (alive) setState('error');
      }
    })();
    const unsubscribe = subscribeSyncStatus(setStatus);
    const onOnline = () => {
      setOnline(true);
      void syncAndRetire();
    };
    const onOffline = () => setOnline(false);
    setOnline(navigator.onLine);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      alive = false;
      unsubscribe();
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [choose, syncAndRetire]);

  const pending = status.pending;

  if (state === 'loading') {
    /* CP1 (SKELETON PARITY): loading is the SAME structure as the ready
     * session — the same full-height grid, the same header row, the same
     * card box — with calm pulse placeholders. The old one-line centered
     * «در حال بارگذاری…» made the whole page jump when the pack loaded. */
    return (
      <main className="mx-auto grid h-[100dvh] w-full max-w-2xl grid-rows-[auto_1fr] gap-2 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-col gap-1.5" aria-hidden>
            <div className="h-5 w-28 animate-pulse rounded bg-indigo-wash" data-offline-loading-title />
            <div className="h-3.5 w-44 animate-pulse rounded bg-indigo-wash" />
          </div>
        </header>
        <div className="flex min-h-0 flex-col gap-2">
          <div
            className="min-h-0 flex-1 animate-pulse rounded-2xl border-2 border-ink-faint/30 bg-card"
            data-offline-loading-card
            aria-hidden
          />
        </div>
        <span className="sr-only" role="status">
          {fa.common.loading}
        </span>
      </main>
    );
  }

  if (state === 'empty' || state === 'error') {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center gap-4 px-6 pb-nav-safe">
        <span
          aria-hidden
          className="grid size-14 place-items-center rounded-2xl bg-indigo text-h2 font-black text-paper"
        >
          は
        </span>
        <h1 className="text-h1 font-black text-indigo">{fa.offlineReview.emptyTitle}</h1>
        <p className="text-body leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.emptyBody}</p>
        <Link
          href="/review"
          className="w-fit rounded-md bg-indigo px-5 py-2.5 text-body font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
        >
          {fa.offlineReview.goPrepare}
        </Link>
      </main>
    );
  }

  if (state === 'synced') {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center gap-4 px-6 pb-nav-safe">
        <h1 className="text-h1 font-black text-indigo">{fa.offlineReview.title}</h1>
        <p role="status" className="text-body leading-[var(--leading-fa)] text-ink-soft">
          {fa.offlineReview.syncDone}
        </p>
        <Link
          href="/review"
          className="w-fit rounded-md bg-indigo px-5 py-2.5 text-body font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
        >
          {fa.offlineReview.goPrepare}
        </Link>
      </main>
    );
  }

  if (!pack) return null;

  return (
    <main className="mx-auto grid h-[100dvh] w-full max-w-2xl grid-rows-[auto_1fr] gap-2 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col">
          <h1 className="text-h3 font-black text-indigo">{fa.offlineReview.title}</h1>
          <p className="text-caption text-ink-soft">
            {fa.offlineReview.preparedCount(pack.entries.length)}
            {' · '}
            {new Intl.DateTimeFormat('fa-IR', { dateStyle: 'short', timeStyle: 'short' }).format(
              new Date(pack.preparedAt),
            )}
            {new Date(pack.expiresAt).getTime() < Date.now() ? ` · ${fa.offlineReview.stale}` : ''}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-full border border-ink-faint bg-surface-sunken px-3 py-1 text-caption font-bold text-ink-soft"
            data-offline-sync-state={syncStateOf(status)}
          >
            {SYNC_STATE_LABEL[syncStateOf(status)]}
          </span>
          {packs.length > 1 ? (
            <select
              value={pack.filter}
              onChange={(e) => {
                const found = packs.find((p) => p.filter === e.target.value);
                if (found) setPack(found);
              }}
              aria-label={fa.offlineReview.filterLabel}
              className="h-10 rounded-md border border-ink-faint bg-paper px-2 text-small text-ink focus:border-ai focus:outline-2 focus:outline-offset-2 focus:outline-ai"
            >
              {packs.map((p) => (
                <option key={p.filter} value={p.filter}>
                  {p.filter}
                </option>
              ))}
            </select>
          ) : null}
          {pending > 0 ? (
            <span
              className="rounded-full border border-warning/50 bg-surface-warm px-3 py-1 text-caption font-bold text-ink-soft"
              data-offline-pending
            >
              {fa.offlineReview.pendingCount(pending)}
            </span>
          ) : null}
          {online ? (
            <button
              type="button"
              onClick={() => void syncAndRetire()}
              disabled={syncing || pending === 0}
              className="min-h-10 rounded-md border-2 border-indigo px-3 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            >
              {syncing ? fa.offlineReview.syncing : fa.offlineReview.syncCta}
            </button>
          ) : null}
          <Link
            href="/review"
            className="text-small font-bold text-indigo underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
          >
            {fa.offlineReview.backReview}
          </Link>
        </div>
      </header>

      <div className="flex min-h-0 flex-col gap-2">
        {pending > 0 ? (
          <p role="status" className="text-caption text-ink-soft">
            {fa.offlineReview.pendingNote}
          </p>
        ) : null}
        {syncResult && (syncResult.failed > 0 || syncResult.offline) ? (
          <p role="status" className="text-caption font-bold text-warning">
            {syncResult.offline
              ? fa.offlineReview.syncOffline
              : fa.offlineReview.syncPartial(syncResult.sent, syncResult.failed)}
          </p>
        ) : null}

        <div className="min-h-0 flex-1">
          <AllReviewRunner
            entries={pack.entries}
            loadFailed={false}
            primaryOrder={pack.primaryOrder}
            primaryTotal={pack.primaryTotal}
            absoluteIndices={pack.absoluteIndices}
            filter={pack.filter}
            canReveal={false}
            initialRevealed={false}
            initialIndex={pack.position ?? 0}
            offline
            onPositionChange={persistPosition}
          />
        </div>
      </div>
    </main>
  );
}
