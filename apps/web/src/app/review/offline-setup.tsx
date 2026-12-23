'use client';

/**
 * HANASO — the offline review control surface (Phase-3 CP-2; FINAL-UX CP-6;
 * OFFLINE-FIRST CP-6 — the compact redesign, 2026-12-23).
 *
 * BEHAVIOR unchanged (the CP2 laws): auto (default) prepares itself once
 * per online session; manual hands the downloads to the learner; off never
 * prepares anything new and NEVER deletes anything. The sync engine stays
 * alive in every mode.
 *
 * The CP-6 redesign (visual only): one compact card with standard spacing
 * (mt-6 from its neighbors), a SEGMENTED mode control (one row, three
 * equal segments — no wrapping), the prepared status as one line, the
 * pending sync state inline with its action, the storage estimate as a
 * quiet sub-row, primary/secondary/tertiary actions visually distinct,
 * token-driven light + dark, and no horizontal scroll at 360px.
 */
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { CloudDownload, CloudOff, RefreshCw } from 'lucide-react';

import { fa } from '@/messages/fa';
import { prepareOfflinePack, storageEstimate } from '@/modules/offline/prepare';
import {
  getSyncStatus,
  listPacks,
  refreshPendingCount,
  subscribeSyncStatus,
  syncPendingReviews,
} from '@/modules/offline/reviews';
import {
  OFFLINE_MODE_CHOICES,
  normalizeOfflineMode,
  readOfflineMode,
  writeOfflineMode,
  type OfflineModeChoice,
} from '@/modules/offline/mode';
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

const MODE_LABEL: Record<OfflineModeChoice, string> = {
  auto: fa.offlineReview.modeAuto,
  manual: fa.offlineReview.modeManual,
  off: fa.offlineReview.modeOff,
};

function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(mb)} مگابایت`;
  return `${new Intl.NumberFormat('fa-IR').format(Math.round(bytes / 1024))} کیلوبایت`;
}

export function OfflineReviewSetup() {
  const [mode, setMode] = useState<OfflineModeChoice>('auto');
  const [filter, setFilter] = useState<'all' | 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom' | 'phrases'>('all');
  const [preparing, setPreparing] = useState(false);
  const [prepared, setPrepared] = useState<{ count: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [packs, setPacks] = useState<OfflineReviewPack[]>([]);
  const [status, setStatus] = useState<SyncStatus>(getSyncStatus());
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<SyncResult | null>(null);
  const [storage, setStorage] = useState<{ usage: number; quota: number } | null>(null);

  const reloadPacks = useCallback(() => {
    void listPacks()
      .then((found) => setPacks(found))
      .catch(() => setPacks([]));
  }, []);

  useEffect(() => {
    setMode(readOfflineMode());
    reloadPacks();
    void refreshPendingCount();
    void storageEstimate().then(setStorage);
    const unsubscribe = subscribeSyncStatus(setStatus);
    const onOnline = () => {
      void refreshPendingCount();
      reloadPacks();
    };
    window.addEventListener('online', onOnline);
    return () => {
      unsubscribe();
      window.removeEventListener('online', onOnline);
    };
  }, [reloadPacks]);

  const changeMode = (next: OfflineModeChoice) => {
    setMode(next);
    writeOfflineMode(next);
    void fetch('/api/settings/prefs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ offlineMode: next }),
    }).catch(() => {
      /* the local choice is already applied; the server copy retries later */
    });
  };

  const prepare = useCallback(async () => {
    setPreparing(true);
    setError(null);
    setPrepared(null);
    const outcome = await prepareOfflinePack(filter, PACK_LIMIT);
    if (outcome.ok && outcome.pack) {
      setPrepared({ count: outcome.count ?? 0 });
      reloadPacks();
      void storageEstimate().then(setStorage);
    } else {
      setError(
        outcome.reason === 'quota'
          ? fa.offlineReview.quotaFull
          : outcome.reason === 'network'
            ? fa.offlineReview.prepareFailed
            : fa.offlineReview.prepareFailed,
      );
    }
    setPreparing(false);
  }, [filter, reloadPacks]);

  const syncNow = useCallback(async () => {
    setSyncing(true);
    try {
      const result = await syncPendingReviews();
      setSyncResult(result);
    } finally {
      setSyncing(false);
      void refreshPendingCount();
      reloadPacks();
    }
  }, [reloadPacks]);

  const newestPack = packs[0];
  const packAgeHours = newestPack
    ? Math.floor((Date.now() - new Date(newestPack.preparedAt).getTime()) / (60 * 60 * 1000))
    : null;
  const preparedCount = packs.reduce((total, pack) => total + pack.entries.length, 0);
  const pending = status.pending;

  return (
    <section
      className="mt-6 flex flex-col gap-3 rounded-2xl border border-indigo/25 bg-card p-4 shadow-card sm:p-5"
      data-offline-review-setup
    >
      {/* ---- the header row: title + the live sync state ---- */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="flex items-center gap-2 text-small font-black text-ink">
          <CloudDownload aria-hidden className="size-4 text-indigo" />
          {fa.offlineReview.title}
        </h2>
        {pending > 0 ? (
          <span
            className="rounded-full border border-warning/60 bg-surface-warm px-2.5 py-0.5 text-caption font-bold text-warning"
            data-offline-pending
          >
            {fa.offlineReview.pendingCount(pending)}
          </span>
        ) : status.lastSyncAt && !syncing ? (
          <span className="text-caption text-ink-faint">{fa.offlineReview.syncCtaDone}</span>
        ) : null}
      </div>

      {/* ---- the mode: ONE segmented control (never wraps) ---- */}
      <div
        role="radiogroup"
        aria-label={fa.offlineReview.modeTitle}
        className="grid grid-cols-3 overflow-hidden rounded-lg border border-ink-faint/60 bg-surface-sunken"
        data-offline-mode-group
      >
        {OFFLINE_MODE_CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            role="radio"
            aria-checked={mode === choice}
            onClick={() => changeMode(choice)}
            data-offline-mode={choice}
            className={[
              'flex min-h-10 items-center justify-center gap-1.5 px-1 text-caption font-bold transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ai',
              mode === choice
                ? 'bg-indigo text-paper shadow-none'
                : 'bg-transparent text-ink-soft hover:bg-surface-warm hover:text-ink',
            ].join(' ')}
          >
            {choice === 'auto' ? (
              <CloudDownload aria-hidden className="size-3.5" />
            ) : choice === 'manual' ? (
              <RefreshCw aria-hidden className="size-3.5" />
            ) : (
              <CloudOff aria-hidden className="size-3.5" />
            )}
            <span className="truncate">{MODE_LABEL[choice]}</span>
          </button>
        ))}
      </div>
      <p className="-mt-1.5 text-caption leading-[var(--leading-fa)] text-ink-soft">
        {mode === 'auto'
          ? fa.offlineReview.modeAutoHint
          : mode === 'manual'
            ? fa.offlineReview.modeManualHint
            : fa.offlineReview.modeOffHint}
      </p>

      {/* ---- the one-line prepared status ---- */}
      <p className="text-caption text-ink-soft" data-offline-status>
        {preparedCount > 0
          ? fa.offlineReview.statusPrepared(preparedCount, packAgeHours ?? 0)
          : fa.offlineReview.statusNone}
      </p>

      {mode !== 'off' ? (
        <>
          {/* ---- the action row: primary / secondary / tertiary ---- */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void prepare()}
              disabled={preparing}
              className="min-h-10 rounded-md bg-indigo px-4 text-small font-bold text-paper shadow-primary-rest transition-shadow hover:shadow-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            >
              {preparing
                ? fa.offlineReview.preparing
                : mode === 'manual'
                  ? fa.offlineReview.prepareCta
                  : fa.offlineReview.refreshCta}
            </button>
            <button
              type="button"
              onClick={() => void syncNow()}
              disabled={syncing || pending === 0}
              className="min-h-10 rounded-md border-2 border-indigo px-3 text-small font-bold text-indigo shadow-line-rest transition-shadow hover:shadow-line-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            >
              {syncing ? fa.offlineReview.syncing : fa.offlineReview.syncCta}
            </button>
            {packs.length > 0 ? (
              <Link
                href="/review/offline"
                className="min-h-10 rounded-md px-2 text-small font-bold text-ai underline underline-offset-4 transition-colors hover:text-ai-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              >
                {fa.offlineReview.startOffline}
              </Link>
            ) : null}
          </div>

          {/* ---- the manual filter (manual mode only, compact) ---- */}
          {mode === 'manual' ? (
            <label className="flex items-center gap-2 text-caption text-ink-soft">
              <span className="shrink-0 font-bold text-ink">{fa.offlineReview.filterLabel}</span>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as typeof filter)}
                className="h-9 min-w-0 flex-1 rounded-md border border-ink-faint bg-paper px-2 text-caption text-ink focus:border-ai focus:outline-2 focus:outline-offset-2 focus:outline-ai"
              >
                {FILTER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
        </>
      ) : (
        <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.modeOffNote}</p>
      )}

      {/* ---- the quiet storage sub-row ---- */}
      {storage ? (
        <p className="border-t border-ink-faint/30 pt-2 text-caption text-ink-faint">
          {fa.offlineReview.storageUsed(formatBytes(storage.usage), formatBytes(storage.quota))}
        </p>
      ) : null}

      {/* ---- the honest outcome rows ---- */}
      {prepared ? (
        <p role="status" className="text-caption font-bold text-success">
          {fa.offlineReview.preparedCount(prepared.count)}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-caption font-bold text-error">
          {error}
        </p>
      ) : null}
      {syncResult ? (
        <p
          role="status"
          className={
            syncResult.failed > 0 || syncResult.offline
              ? 'text-caption font-bold text-warning'
              : 'text-caption font-bold text-success'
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

export { normalizeOfflineMode };
