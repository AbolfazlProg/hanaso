'use client';

/**
 * HANASO — the OFFLINE MANAGER (OFFLINE-FIRST CP-2, 2026-12-23).
 *
 * The storage-management surface the task demands, built on the CP-1 rails
 * (the lessons store + the pack API — no parallel engine):
 *  - the SAVED lessons (IndexedDB, zero network): state badge, size, and an
 *    explicit two-step delete (deletion is ALWAYS a user decision — turning
 *    a mode off never deletes anything);
 *  - the download DOOR: in manual mode the frontier list loads ONLY when the
 *    learner presses the button (manual never downloads — or even lists —
 *    content without an explicit action); in auto mode the same door is the
 *    refresh path; in OFF mode the door is refused client-side before any
 *    network call and the kept-data note shows instead;
 *  - the storage MANAGER: the honest usage breakdown (lessons, review deck,
 *    protected pending events, browser caches, the device quota) and the
 *    SAFE CLEANUP behind an explicit confirmation (rebuildable data only —
 *    pending events, kept packs and the app shell are never touched).
 */
import { useCallback, useEffect, useState } from 'react';
import { Download, HardDrive, RefreshCw, Trash2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import {
  OFFLINE_MODE_EVENT,
  normalizeOfflineMode,
  readOfflineMode,
  type OfflineModeChoice,
} from '@/modules/offline/mode';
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

function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(mb)} مگابایت`;
  return `${new Intl.NumberFormat('fa-IR').format(Math.max(1, Math.round(bytes / 1024)))} کیلوبایت`;
}

type LessonRow = LessonPackRecord;

export function OfflineManager() {
  const [mode, setMode] = useState<OfflineModeChoice>('auto');
  const [saved, setSaved] = useState<LessonRow[] | null>(null);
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

  const reloadLocal = useCallback(() => {
    void listLessonPacks()
      .then(setSaved)
      .catch(() => setSaved([]));
    void measureOfflineStorage()
      .then(setMeasurement)
      .catch(() => setMeasurement(null));
  }, []);

  useEffect(() => {
    setMode(readOfflineMode());
    reloadLocal();
    const onModeEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ mode?: OfflineModeChoice }>).detail;
      if (detail?.mode) setMode(normalizeOfflineMode(detail.mode));
    };
    window.addEventListener(OFFLINE_MODE_EVENT, onModeEvent);
    const onOnline = () => reloadLocal();
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener(OFFLINE_MODE_EVENT, onModeEvent);
      window.removeEventListener('online', onOnline);
    };
  }, [reloadLocal]);

  /* ---- the frontier door: pressed = the ONLY way the list loads ---- */
  const openDoor = useCallback(async () => {
    if (mode === 'off') return; // refused client-side — no network call at all
    setDoorLoading(true);
    setDoorError(null);
    const outcome = await listDownloadableLessons(2);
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
      reloadLocal();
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
    [reloadLocal],
  );

  const removeLesson = useCallback(
    async (row: LessonRow) => {
      await deleteLessonPack(row.chapterSlug, row.stationSlug).catch(() => undefined);
      setDeletingKey(null);
      setDeletedNote(true);
      reloadLocal();
    },
    [reloadLocal],
  );

  const runCleanup = useCallback(async () => {
    setCleanupState('running');
    const result = await cleanupRebuildableOfflineData().catch(() => null);
    setCleanupState('done');
    setCleanupResult(result);
    reloadLocal();
  }, [reloadLocal]);

  const devicePct =
    measurement?.device && measurement.device.quota > 0
      ? Math.min(100, Math.round((measurement.device.usage / measurement.device.quota) * 100))
      : null;
  const cacheEntries = measurement?.caches.reduce((sum, c) => sum + c.entries, 0) ?? 0;

  return (
    <section
      className="mt-4 flex flex-col gap-4 rounded-2xl border-2 border-indigo/30 bg-card p-5 shadow-card"
      data-offline-manager
    >
      <div className="flex flex-col gap-1">
        <h2 className="flex items-center gap-2 text-h3 font-black text-ink">
          <HardDrive aria-hidden className="size-5" />
          {fa.offlineManage.title}
        </h2>
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineManage.lead}</p>
      </div>

      {/* ---- the saved lessons (local truth — zero network) ---- */}
      <div className="flex flex-col gap-2">
        <h3 className="text-body font-bold text-ink">{fa.offlineManage.lessonsTitle}</h3>
        {saved === null && <p className="text-small text-ink-soft">{fa.common.loading}</p>}
        {saved !== null && saved.length === 0 && (
          <p className="text-small text-ink-soft">{fa.offlineManage.lessonsEmpty}</p>
        )}
        {saved?.map((row) => {
          const key = `${row.chapterSlug}/${row.stationSlug}`;
          return (
            <div
              key={row.key}
              className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-ink-faint bg-paper p-3"
              data-offline-saved-lesson
              data-saved-state={isLessonPackFresh(row) ? 'fresh' : 'stale'}
            >
              <div className="flex flex-col">
                <span className="text-body font-bold text-ink">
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
                    className="min-h-9 rounded-md bg-error px-3 text-small font-bold text-paper"
                    data-offline-lesson-delete-confirm
                  >
                    {fa.offlineManage.lessonDeleteConfirm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingKey(null)}
                    className="min-h-9 rounded-md border border-ink-faint px-3 text-small font-bold text-ink-soft"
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
                  className="grid size-9 place-items-center rounded-md border border-ink-faint text-ink-soft transition-colors hover:border-error hover:text-error"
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

      {/* ---- the download door ---- */}
      {mode !== 'off' ? (
        <div className="flex flex-col gap-2 border-t border-ink-faint/40 pt-3">
          <h3 className="text-body font-bold text-ink">{fa.offlineManage.doorTitle}</h3>
          <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{fa.offlineManage.doorHint}</p>
          {frontier === null ? (
            <button
              type="button"
              onClick={() => void openDoor()}
              disabled={doorLoading}
              className="flex w-fit min-h-11 items-center gap-2 rounded-md bg-indigo px-5 text-body font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
              data-offline-door-open
            >
              <RefreshCw aria-hidden className="size-4" />
              {doorLoading ? fa.offlineManage.doorLoading : fa.offlineManage.doorShow}
            </button>
          ) : frontier.length === 0 ? (
            <p className="text-small text-ink-soft">{fa.offlineManage.doorNone}</p>
          ) : (
            <div className="flex flex-col gap-2">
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
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-ink-faint bg-paper p-3"
                    data-offline-downloadable
                    data-download-state={lesson.state}
                  >
                    <div className="flex flex-col">
                      <span className="text-body font-bold text-ink">{lesson.stationTitleFa}</span>
                      <span className="text-caption text-ink-soft">
                        {lesson.chapterTitleFa} · {formatBytes(lesson.sizeEstimateBytes)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => void download(lesson)}
                      disabled={isDownloading || alreadyFresh}
                      className="flex min-h-11 items-center gap-2 rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
                      data-offline-lesson-download
                    >
                      <Download aria-hidden className="size-4" />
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
      ) : (
        <div className="flex flex-col gap-2 border-t border-ink-faint/40 pt-3" data-offline-door-off>
          <h3 className="text-body font-bold text-ink">{fa.offlineManage.doorTitle}</h3>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineManage.offNote}</p>
          <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{fa.offlineManage.offSwitchHint}</p>
        </div>
      )}

      {/* ---- the storage manager ---- */}
      <div className="flex flex-col gap-2 border-t border-ink-faint/40 pt-3">
        <h3 className="text-body font-bold text-ink">{fa.offlineManage.storageTitle}</h3>
        {measurement === null ? (
          <p className="text-small text-ink-soft">{fa.offlineManage.measuring}</p>
        ) : (
          <div className="flex flex-col gap-1 text-small text-ink-soft" data-offline-storage>
            <p>
              {fa.offlineManage.storageLessons(
                measurement.lessonPacks.count,
                formatBytes(measurement.lessonPacks.bytes),
              )}
            </p>
            <p>
              {fa.offlineManage.storageDeck(measurement.reviewDeck.entries, formatBytes(measurement.reviewDeck.bytes))}
            </p>
            <p>{fa.offlineManage.storageCache(cacheEntries, formatBytes(measurement.cacheBytes))}</p>
            {measurement.pendingEvents > 0 ? (
              <p className="font-bold text-warning">{fa.offlineManage.storagePending(measurement.pendingEvents)}</p>
            ) : null}
            {measurement.walkEvents > 0 ? (
              <p className="font-bold text-warning">{fa.offlineManage.storageWalkPending(measurement.walkEvents)}</p>
            ) : null}
            {measurement.device ? (
              <>
                <p>
                  {fa.offlineManage.storageDevice(
                    formatBytes(measurement.device.usage),
                    formatBytes(measurement.device.quota),
                  )}
                </p>
                <div
                  className="h-2 w-full overflow-hidden rounded-full bg-ink-faint/40"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={devicePct ?? undefined}
                >
                  <div
                    className="h-full rounded-full bg-indigo"
                    style={{ width: `${Math.min(100, Math.max(devicePct ?? 0, 2))}%` }}
                  />
                </div>
              </>
            ) : null}
            <p className="text-caption text-ink-faint">{fa.offlineManage.storageApprox}</p>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{fa.offlineManage.cleanupHint}</p>
          {cleanupState === 'idle' ? (
            <button
              type="button"
              onClick={() => setCleanupState('confirm')}
              className="flex w-fit min-h-11 items-center gap-2 rounded-md border-2 border-ink-faint px-4 text-small font-bold text-ink-soft transition-colors hover:border-warning hover:text-warning"
              data-offline-cleanup
            >
              <Trash2 aria-hidden className="size-4" />
              {fa.offlineManage.cleanupCta}
            </button>
          ) : cleanupState === 'confirm' ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void runCleanup()}
                className="min-h-11 rounded-md bg-warning px-4 text-small font-bold text-paper"
                data-offline-cleanup-confirm
              >
                {fa.offlineManage.cleanupConfirm}
              </button>
              <button
                type="button"
                onClick={() => setCleanupState('idle')}
                className="min-h-11 rounded-md border border-ink-faint px-4 text-small font-bold text-ink-soft"
              >
                {fa.offlineManage.cleanupCancel}
              </button>
            </div>
          ) : cleanupState === 'running' ? (
            <p role="status" className="text-small font-bold text-ink-soft">
              {fa.offlineManage.cleanupRunning}
            </p>
          ) : cleanupResult ? (
            <p role="status" className="text-small font-bold text-success">
              {fa.offlineManage.cleanupDone(
                cleanupResult.stalePacksRemoved,
                cleanupResult.cacheEntriesRemoved,
                formatBytes(cleanupResult.bytesFreed),
              )}
            </p>
          ) : (
            <p role="status" className="text-small font-bold text-ink-soft">
              {fa.offlineManage.cleanupNone}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
