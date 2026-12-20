/**
 * HANASO — the progress-summary card (HOME-DASHBOARD CP-1, 2026-12-20).
 *
 * The REAL learning state on home (owner order): the current chapter, the
 * core stations completed OF the total, the current path's progress and —
 * only when real data exists — completed chapters. No invented mastery
 * percentages: the only «درصد» shown is the core-path fraction (a real
 * ratio), and the two doors out are the learning map and (from CP-4) the
 * full statistics page.
 */
import Link from 'next/link';
import { ArrowLeft, BookOpenText, BarChart3 } from 'lucide-react';
import { fa } from '@/messages/fa';
import type { HomeView } from '@/modules/home/home-view';

export function ProgressSummary({ view }: { view: HomeView }) {
  const { path, stats } = view;
  const done = path.coreCompleted;
  const total = path.coreTotal;
  /* the real core-path ratio — the ONLY percentage this card ever shows
   * (never a fabricated mastery estimate; a 0/0 chapter shows no bar). */
  const pct = total > 0 ? Math.round((done / total) * 100) : null;
  const chaptersDone = stats?.chaptersUnderstood ?? 0;

  return (
    <section aria-label={fa.home.progressTitle} className="rounded-md border-2 border-ink-faint bg-card p-5 sm:p-6">
      <p className="text-caption font-bold uppercase tracking-[0.14em] text-ink-faint">{fa.home.progressTitle}</p>
      <h2 className="mt-2 text-h3 font-bold text-ink">
        {fa.home.progressChapter}: {path.chapterTitleFa}
      </h2>
      <p className="mt-1 text-small text-ink-soft">{fa.home.progressCoreDoneOf(done, total)}</p>

      {pct !== null ? (
        <div
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-surface-warm"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={fa.home.progressCoreDoneOf(done, total)}
        >
          <div className="h-full rounded-full bg-indigo" style={{ width: `${Math.min(pct, 100)}%` }} />
        </div>
      ) : null}

      {chaptersDone > 0 ? (
        <p className="mt-3 text-small text-ink-soft">{fa.home.progressChaptersUnderstood(chaptersDone)}</p>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link
          href="/learn"
          className="flex h-11 items-center gap-2 rounded-md border-2 border-indigo bg-card px-5 text-body font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        >
          <BookOpenText aria-hidden className="size-4" />
          {fa.home.progressPathLink}
          <ArrowLeft aria-hidden className="size-4" />
        </Link>
        {/* CP-4: the real detailed-statistics door — home keeps the summary,
         * the charts live on /stats. */}
        <Link
          href="/stats"
          className="flex h-11 items-center gap-2 rounded-md border-2 border-ink-faint bg-card px-5 text-body font-bold text-ink transition-colors hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        >
          <BarChart3 aria-hidden className="size-4" />
          {fa.home.progressStatsLink}
        </Link>
      </div>
    </section>
  );
}
