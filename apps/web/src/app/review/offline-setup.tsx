'use client';

/**
 * HANASO — offline review preparation (Phase-3 CP-2).
 *
 * The prepare door on the review hub:
 *  - fetches the SAME session view as an offline pack and stores it in
 *    IndexedDB (bounded snapshot, 7-day honesty window);
 *  - prefetches only the assets those cards need (writing stroke data + card
 *    audio) so the service worker can serve them offline;
 *  - shows the pending-sync count and replays the queue (same idempotency
 *    keys) — a successful full sync retires the stale packs (single-use law).
 */
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';

import { fa } from '@/messages/fa';
import { collectPackAssets } from '@/modules/offline/assets';
import { parseDates } from '@/modules/offline/serialize';
import {
  deleteAllPacks,
  getSyncStatus,
  listPacks,
  refreshPendingCount,
  savePack,
  subscribeSyncStatus,
  syncPendingReviews,
} from '@/modules/offline/reviews';
import type { OfflineReviewPack, SyncResult, SyncStatus } from '@/modules/offline/types';

const FILTER_OPTIONS: Array<{
  value: 'all' | 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom' | 'phrases';
  label: string;
}> = [
  { value: 'all', label: 'همهٔ کارت‌ها' },
  { value: 'kana', label: 'کانا' },
  { value: 'vocab', label: 'واژگان' },
  { value: 'kanji', label: 'کانجی' },
  { value: 'grammar', label: 'گرامر' },
  { value: 'idiom', label: 'اصطلاحات' },
  { value: 'phrases', label: 'عبارت‌ها' },
];

const PACK_LIMIT = 50;

async function prefetchPackAssets(pack: OfflineReviewPack): Promise<void> {
  const urls = collectPackAssets(pack);
  /* Best-effort: the service worker's media cache (stale-while-revalidate)
   * holds whatever succeeds; a missing asset degrades that card honestly. */
  for (const url of urls) {
    try {
      await fetch(url, { cache: 'reload' });
    } catch {
      /* offline already — the next online prepare refetches */
    }
  }
}

export function OfflineReviewSetup() {
  const [filter, setFilter] = useState<'all' | 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom' | 'phrases'>('all');
  const [preparing, setPreparing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<{ count: number; filter: string } | null>(null);
  const [packs, setPacks] = useState<OfflineReviewPack[]>([]);
  const [status, setStatus] = useState<SyncStatus>(getSyncStatus());
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<SyncResult | null>(null);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let alive = true;
    void listPacks()
      .then((found) => {
        if (alive) setPacks(found);
      })
      .catch(() => {
        if (alive) setPacks([]);
      });
    void refreshPendingCount();
    const unsubscribe = subscribeSyncStatus(setStatus);
    setOffline(navigator.onLine === false);
    const onOnline = () => {
      setOffline(false);
      void refreshPendingCount();
    };
    const onOffline = () => setOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      alive = false;
      unsubscribe();
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const prepare = useCallback(async () => {
    setPreparing(true);
    setError(null);
    setPrepared(null);
    try {
      const res = await fetch(`/api/review/offline-pack?filter=${filter}&limit=${PACK_LIMIT}`);
      const raw = await res.text();
      const json = parseDates<{
        ok: boolean;
        data?: OfflineReviewPack & { count: number };
        error?: { message?: string };
      }>(raw);
      if (!res.ok || !json.ok || !json.data) {
        throw new Error(json.error?.message ?? 'offline-pack failed');
      }
      await savePack(json.data);
      void prefetchPackAssets(json.data);
      setPrepared({ count: json.data.count, filter: json.data.filter });
      const found = await listPacks();
      setPacks(found);
    } catch {
      setError(fa.offlineReview.prepareFailed);
    } finally {
      setPreparing(false);
    }
  }, [filter]);

  const syncNow = useCallback(async () => {
    setSyncing(true);
    try {
      const result = await syncPendingReviews();
      setSyncResult(result);
      if (result.failed === 0 && result.remaining === 0 && result.sent > 0) {
        /* Single-use law: a synced pack is a stale snapshot — retire it so the
         * learner never re-reviews cards the server already graded. */
        await deleteAllPacks();
        setPacks([]);
        setPrepared(null);
      }
    } finally {
      setSyncing(false);
      void refreshPendingCount();
    }
  }, []);

  return (
    <section
      className="flex flex-col gap-3 rounded-2xl border-2 border-indigo/30 bg-card p-5 shadow-card"
      data-offline-review-setup
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-h3 font-black text-ink">{fa.offlineReview.prepareTitle}</h2>
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.prepareBody}</p>
      </div>

      <label className="flex flex-col gap-1">
        <span className="text-small font-bold text-ink">{fa.offlineReview.filterLabel}</span>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as typeof filter)}
          className="h-11 rounded-md border border-ink-faint bg-paper px-3 text-small text-ink focus:border-ai focus:outline-2 focus:outline-offset-2 focus:outline-ai"
        >
          {FILTER_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        onClick={() => void prepare()}
        disabled={preparing || offline}
        className="min-h-11 rounded-md bg-indigo px-5 text-body font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
      >
        {preparing ? fa.offlineReview.preparing : fa.offlineReview.prepareCta}
      </button>

      {prepared ? (
        <p role="status" className="text-small font-bold text-success">
          {fa.offlineReview.preparedCount(prepared.count)}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-small font-bold text-error">
          {error}
        </p>
      ) : null}
      {offline ? <p className="text-caption text-ink-faint">{fa.offlineReview.syncOffline}</p> : null}

      {status.pending > 0 ? (
        <p data-offline-pending className="text-small text-ink-soft">
          {fa.offlineReview.pendingCount(status.pending)}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void syncNow()}
          disabled={syncing || offline || status.pending === 0}
          className="min-h-11 rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
        >
          {syncing ? fa.offlineReview.syncing : fa.offlineReview.syncCta}
        </button>
        {packs.length > 0 ? (
          <Link
            href="/review/offline"
            className="min-h-11 rounded-md bg-indigo px-4 py-2 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
          >
            {fa.offlineReview.startOffline}
          </Link>
        ) : null}
      </div>
      {packs.length > 0 ? <p className="text-caption text-ink-faint">{fa.offlineReview.pendingNote}</p> : null}
      {syncResult ? (
        <p
          role="status"
          className={
            syncResult.failed > 0 || syncResult.offline
              ? 'text-small font-bold text-warning'
              : 'text-small font-bold text-success'
          }
        >
          {syncResult.offline
            ? fa.offlineReview.syncOffline
            : syncResult.failed > 0
              ? fa.offlineReview.syncPartial(syncResult.sent, syncResult.failed)
              : syncResult.sent > 0
                ? fa.offlineReview.syncDone
                : null}
        </p>
      ) : null}
    </section>
  );
}
