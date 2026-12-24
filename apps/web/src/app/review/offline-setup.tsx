'use client';

/**
 * HANASO — the offline review control surface (Phase-3 CP-2; FINAL-UX CP-6
 * — the mode + the honest status).
 *
 * The learner's ONE choice (FINAL-UX CP-6):
 *  - خودکار (DEFAULT): the deck prepares itself once per session while
 *    online — no button, no prompt; new cards land automatically;
 *  - دستی: the learner presses prepare and controls every download;
 *  - غیرفعال: no NEW preparation. Existing packs, pending events and cached
 *    assets are NEVER deleted (the sync engine stays alive in every mode).
 *
 * The status rows are all honest: the prepared deck (count + age), the pending
 * sync count, the device storage estimate, and the quota/network failure
 * messages. The manual prepare uses the same door as the auto engine.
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
import type { OfflineReviewPack, SyncResult, SyncState, SyncStatus } from '@/modules/offline/types';
import { syncStateOf } from '@/modules/offline/types';

/* CP8 — the learner-visible taxonomy is واژه and اصطلاح ONLY: the practical
 * conversational words (chrk / s-line) prepare inside the واژگان pack
 * (categoryOfLegacyKind maps them to vocab), so there is NO «عبارت‌ها»
 * prepare option any more. */
const FILTER_OPTIONS: Array<{
  value: 'all' | 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom';
  label: string;
}> = [
  { value: 'all', label: 'همهٔ کارت‌ها' },
  { value: 'kana', label: 'کانا' },
  { value: 'vocab', label: 'واژگان' },
  { value: 'kanji', label: 'کانجی' },
  { value: 'grammar', label: 'گرامر' },
  { value: 'idiom', label: 'اصطلاحات' },
];

const PACK_LIMIT = 50;

/* CP4 — the 5-state chip's honest fa labels (shared with the offline session). */
const SYNC_STATE_LABEL: Record<SyncState, string> = {
  idle: '—',
  pending: 'در انتظار همگام‌سازی',
  syncing: 'در حال همگام‌سازی…',
  failed: 'همگام‌سازی ناموفق؛ دوباره تلاش می‌شود',
  synced: 'همه‌چیز ثبت شده است',
};

function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(mb)} مگابایت`;
  return `${new Intl.NumberFormat('fa-IR').format(Math.round(bytes / 1024))} کیلوبایت`;
}

export function OfflineReviewSetup() {
  const [mode, setMode] = useState<OfflineModeChoice>('auto');
  const [filter, setFilter] = useState<'all' | 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom'>('all');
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

  return (
    <section
      className="flex flex-col gap-4 rounded-2xl border-2 border-indigo/30 bg-card p-5 shadow-card"
      data-offline-review-setup
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-h3 font-black text-ink">{fa.offlineReview.title}</h2>
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.lead}</p>
      </div>

      {/* ---- the mode (FINAL-UX CP-6) ---- */}
      <div role="radiogroup" aria-label={fa.offlineReview.modeTitle} className="flex flex-wrap gap-2">
        {OFFLINE_MODE_CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            role="radio"
            aria-checked={mode === choice}
            onClick={() => changeMode(choice)}
            data-offline-mode={choice}
            className={[
              'flex min-h-11 items-center gap-2 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
              mode === choice
                ? 'border-indigo bg-indigo-wash text-indigo'
                : 'border-ink-faint bg-card text-ink-soft hover:border-ink-soft hover:text-ink',
            ].join(' ')}
          >
            {choice === 'auto' ? (
              <CloudDownload aria-hidden className="size-4" />
            ) : choice === 'manual' ? (
              <RefreshCw aria-hidden className="size-4" />
            ) : (
              <CloudOff aria-hidden className="size-4" />
            )}
            {choice === 'auto'
              ? fa.offlineReview.modeAuto
              : choice === 'manual'
                ? fa.offlineReview.modeManual
                : fa.offlineReview.modeOff}
          </button>
        ))}
      </div>
      <p className="-mt-2 text-caption leading-[var(--leading-fa)] text-ink-soft">
        {mode === 'auto'
          ? fa.offlineReview.modeAutoHint
          : mode === 'manual'
            ? fa.offlineReview.modeManualHint
            : fa.offlineReview.modeOffHint}
      </p>

      {/* ---- the honest status rows ---- */}
      <div className="flex flex-col gap-1 text-small text-ink-soft" data-offline-status>
        <p>
          <span
            className="me-2 inline-block rounded-full border border-ink-faint bg-surface-sunken px-2.5 py-0.5 text-caption font-bold text-ink-soft"
            data-offline-sync-state={syncStateOf(status)}
          >
            {SYNC_STATE_LABEL[syncStateOf(status)]}
          </span>
          {newestPack
            ? fa.offlineReview.statusPrepared(newestPack.entries.length, packAgeHours ?? 0)
            : fa.offlineReview.statusNone}
        </p>
        {status.pending > 0 ? <p>{fa.offlineReview.pendingCount(status.pending)}</p> : null}
        {storage ? (
          <p className="text-caption text-ink-faint">
            {fa.offlineReview.storageUsed(formatBytes(storage.usage), formatBytes(storage.quota))}
          </p>
        ) : null}
      </div>

      {/* ---- the manual controls (auto: a refresh door; manual: the main
              prepare button; off: no new preparation, data kept) ---- */}
      {mode !== 'off' ? (
        <div className="flex flex-col gap-3">
          {mode === 'manual' ? (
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
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void prepare()}
              disabled={preparing}
              className="min-h-11 rounded-md bg-indigo px-5 text-body font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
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
              disabled={syncing || status.pending === 0}
              className="min-h-11 rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            >
              {syncing ? fa.offlineReview.syncing : fa.offlineReview.syncCta}
            </button>
            {packs.length > 0 ? (
              <Link
                href="/review/offline"
                className="min-h-11 rounded-md border-2 border-ink-faint px-4 py-2 text-small font-bold text-ink-soft transition-colors hover:border-indigo hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
              >
                {fa.offlineReview.startOffline}
              </Link>
            ) : null}
          </div>
        </div>
      ) : (
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.modeOffNote}</p>
      )}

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
      {packs.length > 0 ? <p className="text-caption text-ink-faint">{fa.offlineReview.pendingNote}</p> : null}
    </section>
  );
}

export { normalizeOfflineMode };
