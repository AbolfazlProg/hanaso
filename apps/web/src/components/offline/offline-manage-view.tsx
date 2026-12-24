'use client';
/**
 * HANASO — the offline MANAGE view (OFFLINE-ROOT CP3/CP5, 2026-12-24).
 *
 * The ONE management surface for everything offline, reached from Home's
 * compact two-door card:
 *  - «درس‌ها» — the chapter (station) packs: prepare a chapter's station
 *    pages + writing data + audio for offline walking (the honest limits —
 *    grading/completion need a connection — are stated in the copy);
 *  - «مرور» — the review-deck control (the existing self-contained setup
 *    card, reused verbatim — one component, two doors).
 */
import { useCallback, useEffect, useState } from 'react';
import { CloudDownload } from 'lucide-react';

import { fa } from '@/messages/fa';
import { OfflineReviewSetup } from '@/app/review/offline-setup';
import {
  listStationPacks,
  prepareStationPack,
  type OfflineStationPack,
  type StationPackOutcome,
} from '@/modules/offline/station-pack';

export interface ManageableChapter {
  slug: string;
  titleFa: string;
  levelCode: string;
}

function packAgeHours(pack: OfflineStationPack): number {
  return Math.max(0, Math.floor((Date.now() - pack.preparedAt) / (60 * 60 * 1000)));
}

export function OfflineManageView({ chapters }: { chapters: ManageableChapter[] }) {
  const [packs, setPacks] = useState<OfflineStationPack[]>([]);
  const [busyChapter, setBusyChapter] = useState<string | null>(null);
  const [outcomes, setOutcomes] = useState<Record<string, StationPackOutcome | undefined>>({});

  const reload = useCallback(() => {
    void listStationPacks()
      .then(setPacks)
      .catch(() => setPacks([]));
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const byChapter = new Map(packs.map((p) => [p.chapter, p]));

  const prepareChapter = useCallback(
    async (slug: string) => {
      setBusyChapter(slug);
      setOutcomes((prev) => ({ ...prev, [slug]: undefined }));
      const outcome = await prepareStationPack(slug);
      setOutcomes((prev) => ({ ...prev, [slug]: outcome }));
      reload();
      setBusyChapter(null);
    },
    [reload],
  );

  return (
    <div className="flex flex-col gap-6" data-offline-manage>
      {/* ---- the LESSONS section (CP3) ---- */}
      <section className="flex flex-col gap-4 rounded-2xl border-2 border-indigo/30 bg-card p-5 shadow-card">
        <div className="flex flex-col gap-1">
          <h2 className="text-h3 font-black text-ink">{fa.offlineReview.stationPrepareTitle}</h2>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.offlineReview.stationPrepareBody}</p>
        </div>
        <ul className="flex flex-col gap-2">
          {chapters.map((chapter) => {
            const pack = byChapter.get(chapter.slug);
            const outcome = outcomes[chapter.slug];
            const busy = busyChapter === chapter.slug;
            return (
              <li
                key={chapter.slug}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-ink-faint px-3 py-2"
                data-offline-chapter={chapter.slug}
              >
                <div className="flex min-w-0 flex-col">
                  <span className="text-small font-bold text-ink">{chapter.titleFa}</span>
                  <span className="text-caption text-ink-soft">
                    {pack
                      ? fa.offlineReview.stationPreparedStatus(pack.stationCount, packAgeHours(pack))
                      : fa.offlineReview.stationPrepareNone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void prepareChapter(chapter.slug)}
                  disabled={busy}
                  className="flex min-h-10 items-center gap-2 rounded-md border-2 border-indigo px-3 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <CloudDownload aria-hidden className="size-4" />
                  {busy ? fa.offlineReview.stationPreparing : fa.offlineReview.stationPrepareCta}
                </button>
                {outcome && !outcome.ok ? (
                  <p role="alert" className="w-full text-caption font-bold text-error">
                    {fa.offlineReview.stationPrepareFailed}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---- the REVIEW deck section (the existing self-contained card) ---- */}
      <OfflineReviewSetup />
    </div>
  );
}
