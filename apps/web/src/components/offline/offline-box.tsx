'use client';

/**
 * HANASO — the ONE compact offline box on /review (PROD-REMAINING CP22,
 * 2026-12-26).
 *
 * The owner's law (this wave's binding correction): the TWO big independent
 * sections («مرور آفلاین» + «مدیریت آفلاین») become ONE small compact shared
 * container — NOT two cards side by side, NOT two sections. Everything lives
 * inside the single container:
 *  - the mode choice (خودکار / دستی / غیرفعال) in the header row;
 *  - ONE honest status line (deck · saved lessons · pending events);
 *  - the REVIEW capability as one compact action row (prepare/refresh +
 *    sync + the offline start link; the manual filter sits inline);
 *  - the LESSON capability as two collapsed disclosures (the next-lessons
 *    download door + the saved lessons with their two-step delete) — the
 *    same explicit-action laws (manual never lists/downloads without a
 *    press; off refuses client-side before any network call);
 *  - the storage line as one caption + the safe cleanup text button.
 *
 * The /offline hub keeps its full surfaces; this box is the compact entry
 * point on the review page. All the CP laws carry over unchanged: the mode
 * is the ONE door (`applyOfflineMode`), the pack API is the ONE rail, the
 * two-step delete, the dedupe-first list, the honest quota vocabulary.
 */
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, CloudOff, Download, HardDrive, RefreshCw, Trash2 } from 'lucide-react';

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
import {
  listDownloadableLessons,
  downloadLessonPack,
  type DownloadableLesson,
  type LessonDownloadResult,
} from '@/modules/offline/lesson-download';
import { listLessonPacks, deleteLessonPack, isLessonPackFresh, type LessonPackRecord } from '@/modules/offline/lessons';
import {
  measureOfflineStorage,
  cleanupRebuildableOfflineData,
  type StorageMeasurement,
  type CleanupResult,
} from '@/modules/offline/storage';
import type { OfflineReviewPack, SyncResult, SyncStatus } from '@/modules/offline/types';

/** The next-lessons the download door lists — CP23: at least FIVE future
 * lessons on the real learning path (the API owns the walk-order frontier). */
export const FRONTIER_COUNT = 5;

const PACK_LIMIT = 50;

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

function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(mb)} مگابایت`;
  return `${new Intl.NumberFormat('fa-IR').format(Math.max(1, Math.round(bytes / 1024)))} کیلوبایت`;
}

export function OfflineBox() {
  /* ---- the mode + the review deck (the old OfflineReviewSetup state) ---- */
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

  /* ---- the lessons + the storage line (the old OfflineManager state) ---- */
  const [saved, setSaved] = useState<LessonPackRecord[] | null>(null);
  const [frontier, setFrontier] = useState<DownloadableLesson[] | null>(null);
  const [doorLoading, setDoorLoading] = useState(false);
  const [doorError, setDoorError] = useState<string | null>(null);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const [downloadResult, setDownloadResult] = useState<{
    key: string;
    text: string;
    tone: 'ok' | 'warn' | 'err';
  } | null>(null);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);
  const [deletedNote, setDeletedNote] = useState(false);
  const [measurement, setMeasurement] = useState<StorageMeasurement | null>(null);
  const [cleanupState, setCleanupState] = useState<'idle' | 'confirm' | 'running' | 'done'>('idle');
  const [cleanupResult, setCleanupResult] = useState<CleanupResult | null>(null);

  const reloadPacks = useCallback(() => {
    void listPacks()
      .then((found) => setPacks(found))
      .catch(() => setPacks([]));
  }, []);

  const reloadLessons = useCallback(() => {
    void listLessonPacks()
      .then(setSaved)
      .catch(() => setSaved([]));
    void measureOfflineStorage()
      .then(setMeasurement)
      .catch(() => setMeasurement(null));
  }, []);

  useEffect(() => {
    setMode(readOfflineMode());
    reloadPacks();
    reloadLessons();
    void refreshPendingCount();
    void storageEstimate().then(setStorage);
    const unsubscribe = subscribeSyncStatus(setStatus);
    /* the ONE mode door's event keeps the box in step with the settings
     * page (or a fresh-device server adopt) — the CP-2 law, unchanged. */
    const onModeEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ mode?: OfflineModeChoice }>).detail;
      if (detail?.mode) setMode(normalizeOfflineMode(detail.mode));
    };
    window.addEventListener(OFFLINE_MODE_EVENT, onModeEvent);
    const onOnline = () => {
      void refreshPendingCount();
      reloadPacks();
      reloadLessons();
    };
    window.addEventListener('online', onOnline);
    return () => {
      unsubscribe();
      window.removeEventListener(OFFLINE_MODE_EVENT, onModeEvent);
      window.removeEventListener('online', onOnline);
    };
  }, [reloadPacks, reloadLessons]);

  const changeMode = (next: OfflineModeChoice) => {
    setMode(next);
    void applyOfflineMode(next);
  };

  /* ---- the review deck actions (the old prepare/sync contract) ---- */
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

  /* ---- the lesson download door (the old explicit-action laws) ---- */
  const openDoor = useCallback(async () => {
    if (mode === 'off') return; // refused client-side — no network call at all
    setDoorLoading(true);
    setDoorError(null);
    const outcome = await listDownloadableLessons(FRONTIER_COUNT);
    setDoorLoading(false);
    if (!outcome.ok) {
      setDoorError(fa.offlineManage.doorFailed);
      return;
    }
    setFrontier(outcome.lessons);
  }, [mode]);

  const download = useCallback(
    async (lesson: DownloadableLesson) => {
      const key = `${lesson.chapterSlug}/${lesson.stationSlug}`;
      setDownloadingKey(key);
      setDownloadResult(null);
      const result: LessonDownloadResult = await downloadLessonPack(lesson.chapterSlug, lesson.stationSlug);
      setDownloadingKey(null);

      if (result.ok && result.deduped) {
        setDownloadResult({ key, text: fa.offlineManage.dedupeNote, tone: 'ok' });
      } else if (result.ok) {
        const parts: string[] = [
          fa.offlineManage.savedNote(
            result.assetsFetched + result.assetsSkipped,
            formatBytes(lesson.sizeEstimateBytes),
          ),
        ];
        if ((result.assetsMissing ?? 0) > 0) parts.push(fa.offlineManage.missingAssets(result.assetsMissing));
        setDownloadResult({ key, text: parts.join(' '), tone: (result.assetsMissing ?? 0) > 0 ? 'warn' : 'ok' });
      } else {
        const text =
          result.reason === 'quota'
            ? fa.offlineManage.quotaFull
            : result.reason === 'off-mode'
              ? fa.offlineManage.offSwitchHint
              : fa.offlineManage.networkFailed;
        setDownloadResult({ key, text, tone: 'err' });
      }
      reloadLessons();
      /* refresh the row's state after the download */
      setFrontier((prev) =>
        prev
          ? prev.map((row) =>
              row.chapterSlug === lesson.chapterSlug && row.stationSlug === lesson.stationSlug
                ? { ...row, state: 'fresh' }
                : row,
            )
          : prev,
      );
    },
    [reloadLessons],
  );

  const removeLesson = useCallback(
    async (row: LessonPackRecord) => {
      await deleteLessonPack(row.chapterSlug, row.stationSlug).catch(() => undefined);
      setDeletingKey(null);
      setDeletedNote(true);
      reloadLessons();
    },
    [reloadLessons],
  );

  const runCleanup = useCallback(async () => {
    setCleanupState('running');
    const result = await cleanupRebuildableOfflineData().catch(() => null);
    setCleanupState('done');
    setCleanupResult(result);
    reloadLessons();
  }, [reloadLessons]);

  /* ---- the ONE status line: deck · lessons · pending ---- */
  const deckCount = packs.length > 0 ? (packs[0]?.entries.length ?? 0) : 0;
  const savedCount = saved?.length ?? 0;
  const pendingTotal = status.pending;
  const statusLine = fa.offlineBox.statusLine(deckCount, savedCount, pendingTotal);
  const storageLine = storage
    ? fa.offlineBox.storageLine(formatBytes(storage.usage), formatBytes(storage.quota))
    : null;

  return (
    <section
      className="mt-4 flex flex-col gap-2.5 rounded-lg border border-ink-faint/60 bg-card p-4 shadow-card"
      data-offline-box
    >
      {/* ---- the header row: the title + the mode choice, ONE line ---- */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2 className="flex items-center gap-2 text-h3 font-black text-ink">
          <CloudOff aria-hidden className="size-5 text-indigo" />
          {fa.offlineBox.title}
        </h2>
        <div className="min-w-0 flex-1 sm:max-w-xs">
          <OfflineModeSegmented mode={mode} onChoose={changeMode} showHint={false} />
        </div>
      </div>

      {/* ---- the ONE honest status line (deck · lessons · pending) ---- */}
      <p className="text-small leading-[var(--leading-fa)] text-ink-soft" data-offline-status>
        {statusLine}
      </p>
      <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">
        {mode === 'auto'
          ? fa.offlineReview.modeAutoHint
          : mode === 'manual'
            ? fa.offlineReview.modeManualHint
            : fa.offlineReview.modeOffHint}
      </p>

      {/* ---- the REVIEW capability: ONE compact action row ---- */}
      {mode !== 'off' ? (
        <div className="flex flex-wrap items-center gap-2" data-offline-box-review>
          <span className="text-caption font-bold text-ink-soft">{fa.offlineBox.reviewDoorTitle}:</span>
          {mode === 'manual' ? (
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
              aria-label={fa.offlineReview.filterLabel}
              className="h-9 rounded-md border border-ink-faint bg-paper px-2 text-small text-ink focus:border-ai focus:outline-2 focus:outline-offset-2 focus:outline-ai"
              data-offline-filter
            >
              {FILTER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : null}
          <button
            type="button"
            onClick={() => void prepare()}
            disabled={preparing}
            className="flex min-h-9 items-center gap-1.5 rounded-lg bg-indigo px-3.5 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            data-offline-prepare
          >
            <RefreshCw aria-hidden className="size-3.5" />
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
            className="flex min-h-9 items-center rounded-lg border border-indigo px-3 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            data-offline-sync
          >
            {syncing ? fa.offlineReview.syncing : fa.offlineReview.syncCta}
          </button>
          {packs.length > 0 ? (
            <Link
              href="/review/offline"
              className="flex min-h-9 items-center gap-1 rounded-lg px-2 text-small font-bold text-indigo transition-colors hover:text-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
              data-offline-start
            >
              {fa.offlineReview.startOffline}
              <ArrowLeft aria-hidden className="size-3.5" />
            </Link>
          ) : null}
        </div>
      ) : (
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft" data-offline-box-review>
          {fa.offlineReview.modeOffNote}
        </p>
      )}

      {/* ---- the honest feedback lines (prepare / sync / download) ---- */}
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

      {/* ---- the LESSON capability, part 1: the download door (collapsed) ---- */}
      <details className="rounded-md border border-ink-faint/50 bg-paper" data-offline-box-lessons>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-small font-bold text-ink [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            <Download aria-hidden className="size-4 text-indigo" />
            {fa.offlineBox.lessonsDoorTitle}
          </span>
          <ChevronDown aria-hidden className="size-4 text-ink-faint" />
        </summary>
        <div className="flex flex-col gap-2 border-t border-ink-faint/40 px-3 py-3">
          {mode === 'off' ? (
            <p className="text-small leading-[var(--leading-fa)] text-ink-soft" data-offline-door-off>
              {fa.offlineManage.offNote}
            </p>
          ) : frontier === null ? (
            <button
              type="button"
              onClick={() => void openDoor()}
              disabled={doorLoading}
              className="flex w-fit min-h-9 items-center gap-1.5 rounded-md bg-indigo px-4 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
              data-offline-door-open
            >
              <RefreshCw aria-hidden className="size-3.5" />
              {doorLoading ? fa.offlineManage.doorLoading : fa.offlineManage.doorShow}
            </button>
          ) : frontier.length === 0 ? (
            <p className="text-small text-ink-soft">{fa.offlineManage.doorNone}</p>
          ) : (
            <div className="flex flex-col gap-1.5">
              {frontier.map((lesson) => {
                const key = `${lesson.chapterSlug}/${lesson.stationSlug}`;
                const isDownloading = downloadingKey === key;
                const savedRow = saved?.find(
                  (p) => p.chapterSlug === lesson.chapterSlug && p.stationSlug === lesson.stationSlug,
                );
                const alreadyFresh =
                  lesson.state === 'fresh' || (savedRow !== undefined && isLessonPackFresh(savedRow));
                const isStale = lesson.state === 'stale';
                return (
                  <div
                    key={key}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-ink-faint/60 bg-card px-3 py-2"
                    data-offline-downloadable
                    data-download-state={lesson.state}
                  >
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-small font-bold text-ink">{lesson.stationTitleFa}</span>
                      <span className="text-caption text-ink-soft">
                        {lesson.chapterTitleFa} · {formatBytes(lesson.sizeEstimateBytes)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => void download(lesson)}
                      disabled={isDownloading || alreadyFresh}
                      className="flex min-h-9 shrink-0 items-center gap-1.5 rounded-md border border-indigo px-3 text-caption font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
                      data-offline-lesson-download
                    >
                      <Download aria-hidden className="size-3.5" />
                      {isDownloading
                        ? fa.offlineManage.downloading
                        : alreadyFresh
                          ? fa.offlineManage.downloaded
                          : isStale
                            ? fa.offlineManage.refreshPack
                            : fa.offlineManage.downloadCta}
                    </button>
                  </div>
                );
              })}
              <button
                type="button"
                onClick={() => void openDoor()}
                disabled={doorLoading}
                className="w-fit min-h-9 rounded-md border border-ink-faint px-3 text-caption font-bold text-ink-soft transition-colors hover:border-indigo hover:text-indigo"
              >
                {fa.offlineManage.doorShow}
              </button>
            </div>
          )}
          {doorError ? (
            <p role="alert" className="text-small font-bold text-error">
              {doorError}
            </p>
          ) : null}
          {downloadResult ? (
            <p
              role="status"
              className={
                downloadResult.tone === 'ok'
                  ? 'text-small font-bold text-success'
                  : downloadResult.tone === 'warn'
                    ? 'text-small font-bold text-warning'
                    : 'text-small font-bold text-error'
              }
            >
              {downloadResult.text}
            </p>
          ) : null}
        </div>
      </details>

      {/* ---- the LESSON capability, part 2: the saved lessons (collapsed) ---- */}
      <details className="rounded-md border border-ink-faint/50 bg-paper" data-offline-box-saved>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-small font-bold text-ink [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            <HardDrive aria-hidden className="size-4 text-indigo" />
            {fa.offlineBox.savedDoorTitle(savedCount)}
          </span>
          <ChevronDown aria-hidden className="size-4 text-ink-faint" />
        </summary>
        <div className="flex flex-col gap-1.5 border-t border-ink-faint/40 px-3 py-3">
          {saved === null && <p className="text-small text-ink-soft">{fa.common.loading}</p>}
          {saved !== null && saved.length === 0 && (
            <p className="text-small text-ink-soft">{fa.offlineManage.lessonsEmpty}</p>
          )}
          {saved?.map((row) => {
            const key = `${row.chapterSlug}/${row.stationSlug}`;
            return (
              <div
                key={row.key}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-ink-faint/60 bg-card px-3 py-2"
                data-offline-saved-lesson
                data-saved-state={isLessonPackFresh(row) ? 'fresh' : 'stale'}
              >
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-small font-bold text-ink">
                    {row.data.stationTitleFa}
                    <span
                      className={
                        'ms-2 rounded-full border px-2 py-0.5 text-caption font-bold ' +
                        (isLessonPackFresh(row) ? 'border-success/50 text-success' : 'border-warning/50 text-warning')
                      }
                    >
                      {isLessonPackFresh(row) ? fa.offlineManage.lessonFresh : fa.offlineManage.lessonStale}
                    </span>
                  </span>
                  <span className="text-caption text-ink-soft">
                    {row.data.chapterTitleFa} · {formatBytes(row.sizeEstimateBytes)}
                  </span>
                </div>
                {deletingKey === key ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void removeLesson(row)}
                      className="min-h-9 rounded-md bg-error px-3 text-caption font-bold text-paper"
                      data-offline-lesson-delete-confirm
                    >
                      {fa.offlineManage.lessonDeleteConfirm}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingKey(null)}
                      className="min-h-9 rounded-md border border-ink-faint px-3 text-caption font-bold text-ink-soft"
                    >
                      {fa.offlineManage.lessonDeleteCancel}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setDeletedNote(false);
                      setDeletingKey(key);
                    }}
                    aria-label={`${fa.offlineManage.lessonDelete}: ${row.data.stationTitleFa}`}
                    className="grid size-9 shrink-0 place-items-center rounded-md border border-ink-faint text-ink-soft transition-colors hover:border-error hover:text-error"
                    data-offline-lesson-delete
                  >
                    <Trash2 aria-hidden className="size-4" />
                  </button>
                )}
              </div>
            );
          })}
          {deletedNote && (
            <p role="status" className="text-small text-success">
              {fa.offlineManage.lessonDeleted}
            </p>
          )}
        </div>
      </details>

      {/* ---- the storage line + the safe cleanup door (ONE caption row) ---- */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-ink-faint/40 pt-2">
        <p className="text-caption text-ink-faint" data-offline-storage-line>
          {storageLine ?? (measurement ? fa.offlineBox.storageShort(formatBytes(measurement.lessonPacks.bytes)) : '')}
        </p>
        {cleanupState === 'idle' ? (
          <button
            type="button"
            onClick={() => setCleanupState('confirm')}
            className="flex min-h-8 items-center gap-1 rounded-md px-2 text-caption font-bold text-ink-soft transition-colors hover:text-warning focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
            data-offline-cleanup
          >
            <Trash2 aria-hidden className="size-3.5" />
            {fa.offlineManage.cleanupCta}
          </button>
        ) : cleanupState === 'confirm' ? (
          <span className="flex items-center gap-1.5" data-offline-cleanup-confirm-row>
            <span className="text-caption text-ink-soft">{fa.offlineManage.cleanupHint}</span>
            <button
              type="button"
              onClick={() => void runCleanup()}
              className="min-h-8 rounded-md bg-warning px-3 text-caption font-bold text-paper"
              data-offline-cleanup-confirm
            >
              {fa.offlineManage.cleanupConfirm}
            </button>
            <button
              type="button"
              onClick={() => setCleanupState('idle')}
              className="min-h-8 rounded-md border border-ink-faint px-3 text-caption font-bold text-ink-soft"
            >
              {fa.offlineManage.cleanupCancel}
            </button>
          </span>
        ) : cleanupState === 'running' ? (
          <p role="status" className="text-caption font-bold text-ink-soft">
            {fa.offlineManage.cleanupRunning}
          </p>
        ) : cleanupResult ? (
          <p role="status" className="text-caption font-bold text-success">
            {fa.offlineManage.cleanupDone(
              cleanupResult.stalePacksRemoved,
              cleanupResult.cacheEntriesRemoved,
              formatBytes(cleanupResult.bytesFreed),
            )}
          </p>
        ) : (
          <p role="status" className="text-caption font-bold text-ink-soft">
            {fa.offlineManage.cleanupNone}
          </p>
        )}
      </div>
    </section>
  );
}
