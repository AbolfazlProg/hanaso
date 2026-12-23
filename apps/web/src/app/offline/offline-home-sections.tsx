'use client';

/**
 * HANASO — the offline home sections (OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * Rendered inside the precached `/offline` shell. It reads ONLY local data
 * (IndexedDB + localStorage + the Cache API):
 *  - the prepared LESSONS (title, minutes, size, staleness) — the clickable
 *    list of what genuinely works offline;
 *  - the prepared REVIEW deck (card count + age);
 *  - the pending sync count;
 *  - the offline account marker's name (never a live-session claim).
 * Server-dependent surfaces state their condition honestly («این بخش
 * اینترنت می‌خواهد») — the page never pretends live server data exists.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Map, Repeat2, WifiOff } from 'lucide-react';

import { fa } from '@/messages/fa';
import { offlineAccountName, restoreAccountMarkerIfNeeded } from '@/modules/offline/account';
import { listPreparedLessons, type PreparedLesson } from '@/modules/offline/lessons';
import { getSyncStatus, listPacks, refreshPendingCount, subscribeSyncStatus } from '@/modules/offline/reviews';
import type { SyncStatus } from '@/modules/offline/types';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

function formatKb(bytes: number): string {
  const kb = bytes / 1024;
  if (kb >= 1024) return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(kb / 1024)} مگابایت`;
  return `${faNum(Math.round(kb))} کیلوبایت`;
}

export function OfflineHomeSections() {
  const [account, setAccount] = useState<string | null>(null);
  const [lessons, setLessons] = useState<PreparedLesson[] | null>(null);
  const [packCount, setPackCount] = useState<number | null>(null);
  const [status, setStatus] = useState<SyncStatus>(getSyncStatus());

  useEffect(() => {
    /* the durable marker restore FIRST (a hard browser kill can lose the
     * localStorage copy — the IDB home self-heals it) — then every read. */
    void restoreAccountMarkerIfNeeded()
      .then(() => setAccount(offlineAccountName()))
      .catch(() => undefined);
    void listPreparedLessons()
      .then((found) => setLessons(found))
      .catch(() => setLessons([]));
    void listPacks()
      .then((packs) => setPackCount(packs.reduce((total, pack) => total + pack.entries.length, 0)))
      .catch(() => setPackCount(0));
    void refreshPendingCount();
    const unsubscribe = subscribeSyncStatus(setStatus);
    return unsubscribe;
  }, []);

  const stations = (lessons ?? []).filter((lesson) => lesson.role !== 'map');
  const hasMap = (lessons ?? []).some((lesson) => lesson.role === 'map');

  return (
    <section className="flex w-full flex-col gap-4" data-offline-home>
      {account ? (
        <p className="text-small font-bold text-ink" data-offline-account>
          {fa.offlineHome.accountLine(account)}
        </p>
      ) : null}

      {/* ——— the prepared lessons: what genuinely works offline ——— */}
      <div className="flex flex-col gap-2 rounded-2xl border-2 border-indigo/30 bg-card p-4 text-start">
        <h2 className="flex items-center gap-2 text-body font-black text-indigo">
          <BookOpen aria-hidden className="size-5" />
          {fa.offlineHome.lessonsTitle}
        </h2>
        {lessons === null ? (
          <p className="text-small text-ink-soft">{fa.common.loading}</p>
        ) : stations.length === 0 ? (
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineHome.noLessons}</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {stations.map((lesson) => (
              <li key={lesson.href}>
                <Link
                  href={lesson.href}
                  className="flex items-center justify-between gap-3 rounded-xl border border-ink-faint/50 bg-paper p-3 transition-colors hover:border-indigo"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-small font-bold text-ink">{lesson.titleFa}</span>
                    <span className="text-caption text-ink-faint">
                      {lesson.estMinutes ? fa.offlineHome.minutes(lesson.estMinutes) : null}
                      {lesson.htmlBytes > 0 ? ` · ${formatKb(lesson.htmlBytes)}` : ''}
                    </span>
                  </span>
                  <span className="shrink-0 text-caption font-bold text-indigo">{fa.offlineHome.openLesson}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {hasMap ? (
          <Link
            href={(lessons ?? []).find((lesson) => lesson.role === 'map')?.href ?? '/learn'}
            className="flex items-center gap-2 self-start rounded-xl border border-ink-faint/50 bg-paper px-3 py-2 text-caption font-bold text-ink-soft transition-colors hover:border-indigo hover:text-indigo"
          >
            <Map aria-hidden className="size-4" />
            {fa.offlineHome.openMap}
          </Link>
        ) : null}
      </div>

      {/* ——— the prepared review deck ——— */}
      <div className="flex flex-col gap-2 rounded-2xl border-2 border-indigo/30 bg-card p-4 text-start">
        <h2 className="flex items-center gap-2 text-body font-black text-indigo">
          <Repeat2 aria-hidden className="size-5" />
          {fa.offlineHome.reviewTitle}
        </h2>
        {packCount === null ? (
          <p className="text-small text-ink-soft">{fa.common.loading}</p>
        ) : packCount > 0 ? (
          <>
            <p className="text-small text-ink-soft">{fa.offlineHome.reviewReady(faNum(packCount))}</p>
            <Link
              href="/review/offline"
              className="w-fit rounded-xl bg-indigo px-4 py-2 text-small font-bold text-paper transition-colors hover:bg-indigo-deep"
            >
              {fa.offlineReview.startOffline}
            </Link>
          </>
        ) : (
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineHome.noReview}</p>
        )}
        {status.pending > 0 ? (
          <p className="text-caption font-bold text-warning">{fa.offlineReview.pendingCount(status.pending)}</p>
        ) : null}
      </div>

      {/* ——— the honest condition of server-dependent surfaces ——— */}
      <p className="flex items-start gap-2 rounded-xl border border-ink-faint/40 bg-surface-warm px-4 py-3 text-small leading-[var(--leading-fa)] text-ink-soft">
        <WifiOff aria-hidden className="mt-0.5 size-4 shrink-0" />
        {fa.offlineHome.serverDependent}
      </p>
    </section>
  );
}
