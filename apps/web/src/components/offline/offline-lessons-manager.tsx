'use client';

/**
 * HANASO — the offline lessons manager (OFFLINE-FIRST CP-2, 2026-12-23).
 *
 * The mode-honest surface for LESSON downloads:
 *  - MANUAL: the per-lesson download door — every preparable station in the
 *    learner's plan (the server-computed frontier + next, the same gate the
 *    auto engine uses: locked/completed/unmet-prerequisite stations never
 *    appear) carries its own «دانلود» button; the prepared state shows the
 *    size + a per-lesson removal;
 *  - AUTO: the honest state of what auto-preparation stored (a refresh door);
 *  - OFF: no new download buttons — the prepared list + the note that
 *    nothing is deleted (the explicit removal door stays).
 *
 * The storage panel (every mode): HANASO's cached bytes (lesson pages +
 * media), the pending sync count, the pack cards, the browser's overall
 * estimate, and the confirm-gated removal — an EXPLICIT independent action,
 * never automatic, never touching unsynced events.
 */
import { useCallback, useEffect, useState } from 'react';
import { CloudDownload, HardDriveDownload, Trash2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { readOfflineMode, type OfflineModeChoice } from '@/modules/offline/mode';
import {
  fetchLessonPlan,
  listPreparedLessons,
  prepareSingleLesson,
  deletePreparedLesson,
  type LessonPlanStation,
  type PreparedLesson,
} from '@/modules/offline/lessons';
import { storageBreakdown, deletePreparedContent, type StorageBreakdown } from '@/modules/offline/management';
import { discardOps, listConflictedOps, listStrangerOps } from '@/modules/offline/reviews';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(mb)} مگابایت`;
  if (bytes <= 0) return '۰';
  return `${faNum(Math.max(1, Math.round(bytes / 1024)))} کیلوبایت`;
}

type DownloadState = { stationSlug: string; state: 'downloading' | 'error' | 'done' } | null;

interface ConflictedOp {
  id: string;
  conflictMessage?: string;
  at: number;
}

export function OfflineLessonsManager() {
  const [mode, setMode] = useState<OfflineModeChoice>('auto');
  const [ready, setReady] = useState(false);
  const [plan, setPlan] = useState<LessonPlanStation[] | null>(null);
  const [prepared, setPrepared] = useState<PreparedLesson[]>([]);
  const [storage, setStorage] = useState<StorageBreakdown | null>(null);
  const [download, setDownload] = useState<DownloadState>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteResult, setDeleteResult] = useState<string | null>(null);
  const [strangerCount, setStrangerCount] = useState(0);
  const [conflicted, setConflicted] = useState<ConflictedOp[]>([]);

  const reload = useCallback(async () => {
    const [lessons, breakdown, strangers, conflicts] = await Promise.all([
      listPreparedLessons().catch(() => [] as PreparedLesson[]),
      storageBreakdown().catch(() => null),
      listStrangerOps().catch(() => []),
      listConflictedOps().catch(() => [] as Array<ConflictedOp & { conflicted?: boolean }>),
    ]);
    setPrepared(lessons);
    setStorage(breakdown);
    setStrangerCount(strangers.length);
    setConflicted(conflicts as ConflictedOp[]);
  }, []);

  const loadPlan = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.onLine) return;
    const fetched = await fetchLessonPlan().catch(() => null);
    setPlan(fetched ? fetched.lessons : null);
  }, []);

  useEffect(() => {
    setMode(readOfflineMode());
    setReady(true);
    void reload();
    void loadPlan();
  }, [reload, loadPlan]);

  const downloadOne = async (station: LessonPlanStation) => {
    setDownload({ stationSlug: station.stationSlug, state: 'downloading' });
    setDownloadError(null);
    const outcome = await prepareSingleLesson(station.chapterSlug, station.stationSlug);
    setDownload(null);
    if (outcome.ok) {
      setDownload({ stationSlug: station.stationSlug, state: 'done' });
      await reload();
    } else {
      setDownloadError(
        outcome.reason === 'not-in-plan'
          ? fa.offlineLessons.notInPlan
          : outcome.reason === 'quota'
            ? fa.offlineReview.quotaFull
            : fa.offlineReview.prepareFailed,
      );
      setDownload({ stationSlug: station.stationSlug, state: 'error' });
    }
  };

  const removeOne = async (lesson: PreparedLesson) => {
    await deletePreparedLesson(lesson.href).catch(() => undefined);
    await reload();
  };

  const discardConflicts = async () => {
    await discardOps(conflicted.map((op) => op.id)).catch(() => undefined);
    await reload();
  };

  const runDelete = async (what: { lessons?: boolean; packs?: boolean; media?: boolean }) => {
    const outcome = await deletePreparedContent(what);
    setConfirmDelete(false);
    setDeleteResult(fa.offlineLessons.deletedReport(faNum(outcome.lessonsRemoved), faNum(outcome.packsRemoved)));
    await reload();
  };

  const preparedBySlug = new Map(
    prepared.filter((lesson) => lesson.role !== 'map').map((lesson) => [lesson.stationSlug, lesson]),
  );
  const canDownload = ready && mode === 'manual';

  return (
    <div className="flex flex-col gap-4" data-offline-lessons-manager>
      {/* ——— the per-lesson downloads (MANUAL's door; AUTO shows state) ——— */}
      <div className="flex flex-col gap-2">
        <h3 className="flex items-center gap-2 text-small font-black text-ink">
          <CloudDownload aria-hidden className="size-4 text-indigo" />
          {fa.offlineLessons.title}
        </h3>
        {mode === 'off' ? (
          <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{fa.offlineLessons.offNote}</p>
        ) : plan === null ? (
          <p className="text-caption text-ink-faint">
            {navigator.onLine ? fa.common.loading : fa.offlineLessons.planOffline}
          </p>
        ) : plan.length === 0 ? (
          <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">
            {fa.offlineLessons.nothingPreparable}
          </p>
        ) : (
          <ul className="flex flex-col gap-1.5">
            {plan.map((station) => {
              const done = preparedBySlug.get(station.stationSlug);
              const busy = download?.stationSlug === station.stationSlug && download.state === 'downloading';
              const justDone = download?.stationSlug === station.stationSlug && download.state === 'done';
              return (
                <li
                  key={station.stationSlug}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-ink-faint/40 bg-card px-3 py-2"
                  data-offline-lesson-row={station.stationSlug}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-small font-bold text-ink">{station.titleFa}</span>
                    <span className="text-caption text-ink-faint">
                      {station.role === 'frontier' ? fa.offlineLessons.frontier : fa.offlineLessons.next}
                      {station.estMinutes ? ` · ${fa.offlineHome.minutes(station.estMinutes)}` : ''}
                      {done && done.htmlBytes > 0 ? ` · ${formatBytes(done.htmlBytes)}` : ''}
                    </span>
                  </span>
                  {done ? (
                    <>
                      {justDone ? (
                        <span role="status" className="text-caption font-bold text-success">
                          {fa.offlineLessons.downloaded}
                        </span>
                      ) : (
                        <span className="text-caption font-bold text-success">{fa.offlineLessons.ready}</span>
                      )}
                      <button
                        type="button"
                        onClick={() => void removeOne(done)}
                        aria-label={fa.offlineLessons.removeOne}
                        className="grid size-9 place-items-center rounded-md text-ink-faint transition-colors hover:bg-surface-warm hover:text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
                      >
                        <Trash2 aria-hidden className="size-4" />
                      </button>
                    </>
                  ) : canDownload ? (
                    <button
                      type="button"
                      onClick={() => void downloadOne(station)}
                      disabled={busy}
                      className="flex min-h-9 items-center gap-1.5 rounded-md bg-indigo px-3 text-caption font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <HardDriveDownload aria-hidden className="size-4" />
                      {busy ? fa.offlineReview.preparing : fa.offlineLessons.downloadCta}
                    </button>
                  ) : (
                    <span className="text-caption text-ink-faint">{fa.offlineLessons.autoWillHandle}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {downloadError ? (
          <p role="alert" className="text-caption font-bold text-error">
            {downloadError}
          </p>
        ) : null}
        {strangerCount > 0 ? (
          <p className="text-caption font-bold text-warning">{fa.offlineLessons.strangerOps(faNum(strangerCount))}</p>
        ) : null}
        {conflicted.length > 0 ? (
          /* OFFLINE-FIRST CP-3 — the definitive server refusals: surfaced with
           * the server's own Persian message, an explicit discard, never a
           * silent drop, never an infinite retry. */
          <div
            className="flex flex-col gap-1.5 rounded-lg border border-warning/50 bg-surface-warm px-3 py-2"
            data-offline-conflicts
          >
            <p className="text-caption font-bold text-warning">
              {fa.offlineLessons.conflictTitle(faNum(conflicted.length))}
            </p>
            {conflicted.slice(0, 3).map((op) => (
              <p key={op.id} className="text-caption leading-[var(--leading-fa)] text-ink-soft">
                {op.conflictMessage ?? fa.offlineLessons.conflictFallback}
              </p>
            ))}
            <button
              type="button"
              onClick={() => void discardConflicts()}
              className="w-fit min-h-9 rounded-md border border-ink-faint px-3 text-caption font-bold text-ink-soft transition-colors hover:border-error hover:text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
            >
              {fa.offlineLessons.conflictDiscard}
            </button>
          </div>
        ) : null}
      </div>

      {/* ——— the storage panel ——— */}
      <div
        className="flex flex-col gap-2 rounded-lg border border-ink-faint/40 bg-surface-warm/60 px-3 py-2.5"
        data-offline-storage
      >
        <h3 className="flex items-center gap-2 text-small font-black text-ink">
          <HardDriveDownload aria-hidden className="size-4 text-indigo" />
          {fa.offlineLessons.storageTitle}
        </h3>
        {storage === null ? (
          <p className="text-caption text-ink-faint">{fa.common.loading}</p>
        ) : (
          <ul className="flex flex-col gap-0.5 text-caption text-ink-soft">
            <li>
              {fa.offlineLessons.lessonBytes(
                faNum(storage.caches.find((c) => c.label === 'lessons')?.entries ?? 0),
                formatBytes(storage.lessonBytes),
              )}
            </li>
            <li>
              {fa.offlineLessons.mediaBytes(
                faNum(storage.caches.filter((c) => c.label === 'media').reduce((t, c) => t + c.entries, 0)),
                formatBytes(storage.mediaBytes),
              )}
            </li>
            {storage.packCards > 0 ? <li>{fa.offlineReview.statusPrepared(storage.packCards, 0)}</li> : null}
            <li>{fa.offlineReview.pendingCount(storage.pendingOps)}</li>
            {storage.browser ? (
              <li className="text-ink-faint">
                {fa.offlineReview.storageUsed(formatBytes(storage.browser.usage), formatBytes(storage.browser.quota))}
              </li>
            ) : null}
          </ul>
        )}
        {/* the EXPLICIT removal door — confirm-gated, independent, never automatic */}
        {confirmDelete ? (
          <div
            className="flex flex-col gap-2 rounded-md border border-error/40 bg-card p-3"
            role="alertdialog"
            aria-label={fa.offlineLessons.deleteTitle}
          >
            <p className="text-caption font-bold text-error">{fa.offlineLessons.deleteConfirm}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void runDelete({ lessons: true, media: true })}
                className="min-h-9 rounded-md bg-error px-3 text-caption font-bold text-paper transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              >
                {fa.offlineLessons.deleteCta}
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="min-h-9 rounded-md border border-ink-faint px-3 text-caption font-bold text-ink-soft transition-colors hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              >
                {fa.offlineReview.modeOff}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="w-fit min-h-9 rounded-md border border-ink-faint px-3 text-caption font-bold text-ink-faint transition-colors hover:border-error hover:text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            {fa.offlineLessons.deleteTitle}
          </button>
        )}
        {deleteResult ? (
          <p role="status" className="text-caption font-bold text-success">
            {deleteResult}
          </p>
        ) : null}
      </div>
    </div>
  );
}
