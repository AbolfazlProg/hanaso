'use client';
/**
 * HANASO — the compact Home OFFLINE card (OFFLINE-ROOT CP5, 2026-12-24).
 *
 * ONE card, TWO doors — the mission's merge law:
 *  - «مدیریت محتوای آفلاین» → /offline/manage (the station packs + the
 *    review-deck setup live there — the big surfaces stay off Home);
 *  - «مرور آفلاین» → /review/offline (the offline session).
 * One honest status line (decks · chapters · pending sync) replaces the
 * sprawling sections Home used to lack entirely — the card is compact by
 * construction and never grows: every new offline capability joins the
 * MANAGE page, not this card.
 */
import Link from 'next/link';
import { CloudDownload, PlayCircle } from 'lucide-react';

import { fa } from '@/messages/fa';
import { useEffect, useState } from 'react';
import { getSyncStatus, subscribeSyncStatus, listPacks } from '@/modules/offline/reviews';
import { listStationPacks } from '@/modules/offline/station-pack';
import type { SyncStatus } from '@/modules/offline/types';

export function OfflineHomeCard() {
  const [deckCount, setDeckCount] = useState(0);
  const [chapterCount, setChapterCount] = useState(0);
  const [status, setStatus] = useState<SyncStatus>(getSyncStatus());

  useEffect(() => {
    const readCounts = () => {
      void listPacks()
        .then((packs) => setDeckCount(packs.length))
        .catch(() => setDeckCount(0));
      void listStationPacks()
        .then((packs) => setChapterCount(packs.length))
        .catch(() => setChapterCount(0));
    };
    readCounts();
    const unsubscribe = subscribeSyncStatus(setStatus);
    const onOnline = () => readCounts();
    window.addEventListener('online', onOnline);
    return () => {
      unsubscribe();
      window.removeEventListener('online', onOnline);
    };
  }, []);

  return (
    <section
      className="flex flex-col gap-3 rounded-2xl border-2 border-indigo/30 bg-card p-4 shadow-card"
      data-offline-home-card
    >
      <p className="text-h3 font-black text-ink">{fa.offlineReview.homeCardTitle}</p>
      <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">
        {fa.offlineReview.homeCardStatus(deckCount, chapterCount, status.pending)}
      </p>
      <div className="flex flex-wrap gap-2">
        <Link
          href="/offline/manage"
          className="flex min-h-11 items-center gap-2 rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
        >
          <CloudDownload aria-hidden className="size-4" />
          {fa.offlineReview.homeCardManage}
        </Link>
        <Link
          href="/review/offline"
          className="flex min-h-11 items-center gap-2 rounded-md border-2 border-ink-faint px-4 text-small font-bold text-ink-soft transition-colors hover:border-indigo hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai"
        >
          <PlayCircle aria-hidden className="size-4" />
          {fa.offlineReview.homeCardReview}
        </Link>
      </div>
    </section>
  );
}
