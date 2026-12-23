'use client';

/**
 * The offline hub island — the LOCAL truth this device holds right now:
 *  - the pre-downloaded LESSONS (each opens /learn/offline?c&s, fully
 *    readable/listenable offline);
 *  - the prepared REVIEW deck + its pending sync count (opens /review/offline);
 *  - honest empty/needs-connection notes for everything else.
 * No server calls (the network is down by definition here); IndexedDB only.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, RefreshCw } from 'lucide-react';

import { fa } from '@/messages/fa';
import { listLessonPacks, isLessonPackFresh } from '@/modules/offline/lessons';
import { listPacks, getSyncStatus, subscribeSyncStatus } from '@/modules/offline/reviews';
import { walkEventCount } from '@/modules/offline/walk-queue';

export function OfflineHub() {
  const [lessons, setLessons] = useState<Awaited<ReturnType<typeof listLessonPacks>> | null>(null);
  const [reviewCount, setReviewCount] = useState<number | null>(null);
  const [pending, setPending] = useState(0);
  const [walkPending, setWalkPending] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const unsubscribe = subscribeSyncStatus((status) => setPending(status.pending));
    (async () => {
      try {
        const [packs, reviewPacks, walkEvents] = await Promise.all([
          listLessonPacks().catch(() => [] as Awaited<ReturnType<typeof listLessonPacks>>),
          listPacks().catch(() => []),
          walkEventCount().catch(() => 0),
        ]);
        if (cancelled) return;
        setLessons(packs);
        setReviewCount(reviewPacks.length > 0 ? (reviewPacks[0]?.entries.length ?? 0) : 0);
        setPending(getSyncStatus().pending);
        setWalkPending(walkEvents);
      } catch {
        if (!cancelled) setLessons([]);
      }
    })();
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  return (
    <section className="flex w-full max-w-md flex-col gap-4 text-start" data-offline-hub>
      {/* ---- the pre-downloaded lessons ---- */}
      <div className="flex flex-col gap-2 rounded-md border border-ink-faint bg-card p-4">
        <h2 className="flex items-center gap-2 text-h3 font-bold text-indigo">
          <BookOpen aria-hidden className="size-5" />
          {fa.offlineLesson.hubLessonsTitle}
        </h2>
        {lessons === null && <p className="text-small text-ink-soft">{fa.common.loading}</p>}
        {lessons !== null && lessons.length === 0 && (
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineLesson.hubEmptyLessons}</p>
        )}
        {lessons !== null &&
          lessons.length > 0 &&
          lessons.slice(0, 4).map((lesson) => (
            <Link
              key={lesson.key}
              href={`/learn/offline?c=${encodeURIComponent(lesson.chapterSlug)}&s=${encodeURIComponent(lesson.stationSlug)}`}
              className="flex flex-col gap-1 rounded-md border border-ink-faint bg-paper p-3 text-start transition-colors hover:border-ai"
              data-offline-lesson-link
            >
              <span className="text-body font-bold text-ink">{lesson.data.stationTitleFa}</span>
              <span className="text-caption text-ink-soft">
                {lesson.data.chapterTitleFa}
                {!isLessonPackFresh(lesson) ? ` · ${fa.offlineLesson.staleShort}` : ''}
              </span>
            </Link>
          ))}
      </div>

      {/* ---- the prepared review deck ---- */}
      <div className="flex flex-col gap-2 rounded-md border border-ink-faint bg-card p-4">
        <h2 className="flex items-center gap-2 text-h3 font-bold text-indigo">
          <RefreshCw aria-hidden className="size-5" />
          {fa.offlineLesson.hubReviewTitle}
        </h2>
        {reviewCount !== null && reviewCount > 0 ? (
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">
            {fa.offlineReview.preparedCount(reviewCount)}
            {pending > 0 ? ' · ' + fa.offlineReview.pendingCount(pending) : ''}
          </p>
        ) : (
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.emptyTitle}</p>
        )}
        {reviewCount !== null && reviewCount > 0 && (
          <Link
            href="/review/offline"
            className="flex h-11 w-fit items-center rounded-md border border-indigo px-5 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash"
          >
            {fa.offlineReview.startOffline}
          </Link>
        )}
      </div>

      {pending > 0 && (
        <p className="text-caption leading-[var(--leading-fa)] text-ink-faint">
          {fa.offlineReview.pendingCount(pending)}
        </p>
      )}
      {walkPending > 0 && (
        <p className="text-caption leading-[var(--leading-fa)] text-ink-faint">
          {fa.offlineLesson.hubWalkPending(walkPending)}
        </p>
      )}
      <p className="text-caption leading-[var(--leading-fa)] text-ink-faint">{fa.offlineLesson.hubOfflineNote}</p>
    </section>
  );
}
