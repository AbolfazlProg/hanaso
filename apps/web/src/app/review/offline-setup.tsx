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
import { ArrowLeft } from 'lucide-react';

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
  OFFLINE_MODE_EVENT,
  normalizeOfflineMode,
  readOfflineMode,
  applyOfflineMode,
  type OfflineModeChoice,
} from '@/modules/offline/mode';
import { OfflineModeSegmented } from '@/components/offline/mode-segmented';
import type { OfflineReviewPack, SyncResult, SyncStatus } from '@/modules/offline/types';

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
  /* CP8: «عبارت‌ها» is GONE (the two-label law) — the legacy expression
   * cards ride the واژگان/اصطلاحات filters by their own term law. */
];

const PACK_LIMIT = 50;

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
    /* CP-2 — the ONE mode door's event keeps an open box in step with a
     * change made in the settings page (or a fresh-device server adopt). */
    const onModeEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ mode?: OfflineModeChoice }>).detail;
      if (detail?.mode) setMode(normalizeOfflineMode(detail.mode));
    };
    window.addEventListener(OFFLINE_MODE_EVENT, onModeEvent);
    const onOnline = () => {
      void refreshPendingCount();
      reloadPacks();
    };
    window.addEventListener('online', onOnline);
    return () => {
      unsubscribe();
      window.removeEventListener(OFFLINE_MODE_EVENT, onModeEvent);
      window.removeEventListener('online', onOnline);
    };
  }, [reloadPacks]);

  const changeMode = (next: OfflineModeChoice) => {
    setMode(next);
    void applyOfflineMode(next); /* the ONE door: local truth now, server copy best-effort */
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
      className="flex flex-col gap-3 rounded-xl border border-indigo/30 bg-card p-4 shadow-card"
      data-offline-review-setup
    >
      <div className="flex flex-col gap-0.5">
        <h2 className="text-h3 font-black text-ink">{fa.offlineReview.title}</h2>
        <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.lead}</p>
      </div>

      {/* ---- the mode (the CP-6 shared segmented control; every
              radiogroup semantic + data-offline-mode hook is identical) ---- */}
      <OfflineModeSegmented mode={mode} onChoose={changeMode} />

      {/* ---- the honest status rows (compact: one line each, the storage
              line folded to a caption) ---- */}
      <div className="flex flex-col gap-0.5 text-small leading-[var(--leading-fa)] text-ink-soft" data-offline-status>
        <p className="truncate">
          {newestPack
            ? fa.offlineReview.statusPrepared(newestPack.entries.length, packAgeHours ?? 0)
            : fa.offlineReview.statusNone}
        </p>
        {status.pending > 0 ? (
          <p className="font-bold text-warning">{fa.offlineReview.pendingCount(status.pending)}</p>
        ) : null}
        {storage ? (
          <p className="truncate text-caption text-ink-faint">
            {fa.offlineReview.storageUsed(formatBytes(storage.usage), formatBytes(storage.quota))}
          </p>
        ) : null}
      </div>

      {/* ---- the manual controls (auto: a refresh door; manual: the main
              prepare button; off: no new preparation, data kept) ---- */}
      {mode !== 'off' ? (
        <div className="flex flex-col gap-2.5">
          {mode === 'manual' ? (
            <label className="flex flex-col gap-1">
              <span className="text-caption font-bold text-ink-soft">{fa.offlineReview.filterLabel}</span>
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
          {/* CP-6: the primary/secondary hierarchy — the prepare door is the
                  one filled action; sync is the quiet outline; the offline
                  start is a plain text link. */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void prepare()}
              disabled={preparing}
              className="min-h-11 rounded-lg bg-indigo px-4 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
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
              className="min-h-11 rounded-lg border border-indigo px-3 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            >
              {syncing ? fa.offlineReview.syncing : fa.offlineReview.syncCta}
            </button>
            {packs.length > 0 ? (
              <Link
                href="/review/offline"
                className="flex min-h-11 items-center gap-1 rounded-lg px-2 text-small font-bold text-indigo transition-colors hover:text-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
              >
                {fa.offlineReview.startOffline}
                <ArrowLeft aria-hidden className="size-4" />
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
