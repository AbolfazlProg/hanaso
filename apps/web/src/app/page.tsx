import Link from 'next/link';
import { ArrowLeft, BarChart3, Compass, Repeat2 } from 'lucide-react';
import { resolveLearnerId } from '@/lib/learner/server';
import { loadHomeData } from '@/modules/home/server';
import { SiteNav } from '@/components/site-nav';
import { RecoveryNudge } from '@/components/auth/recovery-nudge';
import { StreakCard } from '@/components/dashboard/streak-card';
import { GoalCard } from '@/components/dashboard/goal-card';
import { HomeNotifications } from '@/components/notifications/home-notifications';
import { OfflineHomeBox } from '@/components/dashboard/offline-home-box';
import { ForecastCard } from '@/components/dashboard/forecast-card';
import { fa } from '@/messages/fa';

/**
 * / — the LEARNER HOME (TASK-HANASO-17).
 *
 * «داشبورد یک تصمیم است، نه ویترین» (KB dashboard-blueprint §۱ / PG-01):
 * one glance answers «امروز چه کار کنم؟» and ONE click enters the real
 * lesson — no intermediate pages, no repeated chapter intro, no fake numbers.
 *
 * Everything on this page is resolved from REAL progress on the server (RSC,
 * force-dynamic — PG-01: «RSC با دادهٔ اولیه؛ بدون اسپینر سمت کلاینت»):
 *   greeting (short, name-less — no valid name data exists yet)
 *   → the ONE primary CTA (six learner states — modules/home/home-view.ts)
 *   → the «درس بعدی» secondary card (only when it differs from the primary)
 *   → the honest review line (FSRS engine not integrated — never a fake count)
 *   → the compact path strip (no future totals — progressive reveal)
 *   → honest one-line stats.
 *
 * The old M0 infrastructure landing (bilingual sample + version card) is
 * replaced on purpose; the version/health line survives as a tiny footer.
 */
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const learnerId = await resolveLearnerId();
  /* CP6 (2026-12-24): the ONE Home loader — backfill (the write path) first,
   * then home (internally parallel) ∥ stats ∥ accountDoor with the forecast
   * chained off home's timezone. Measured on real PG18 (see the CP6
   * evidence): the serial composition read 55 queries / 36.0 ms warm with
   * the writing-prefs row read 11×; the parallel composition holds the
   * query count while the wall time drops — the counts stay post-backfill
   * (ROOT-FIX §7's law, kept) and the forecast still degrades to null on
   * an outage (CP-3's law, kept). */
  const { home, stats, accountDoor, forecast } = await loadHomeData(learnerId);
  const { view, dateLine, activity, dailyGoal, reminderEnabled, reminderHour, timezone } = home;
  const reviewDueCount = stats.totalDue;

  /* ROOT-FIX §۵: the card's STATE also follows the unified total — a learner
   * whose due cards are all vocab (legacy count 0) still sees the review CTA. */
  const reviewKindOverride: 'due' | 'empty' | 'queue_pending' | null =
    (stats.totalDue ?? 0) > 0 ? 'due' : view.review.kind === 'hidden' ? null : view.review.kind;

  const primaryLabel =
    view.primary.state === 'resume'
      ? fa.home.primaryResume
      : view.primary.state === 'resume_expired'
        ? fa.home.primaryRestart
        : view.primary.state === 'gate'
          ? fa.home.primaryGate
          : view.primary.state === 'next'
            ? fa.home.primaryNext
            : view.primary.state === 'review_course'
              ? fa.home.primaryReviewCourse
              : fa.home.primaryStart;

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="home"
        reviewDueCount={reviewDueCount}
      />

      {/* POST-RELEASE CP13 — the home's REAL facts wired to the in-app
       * notification track (goal reached / streak risk / the chosen-hour
       * review reminder). The pure law + the dedupe door live in the
       * module; an outage fires nothing. */}
      <HomeNotifications
        activity={activity}
        dailyGoal={dailyGoal}
        dueNow={forecast?.dueNow ?? null}
        reminderEnabled={reminderEnabled}
        reminderHour={reminderHour}
        timezone={timezone}
      />

      {/* OWNER UI/UX PASS (2026-12-20): pb-nav-safe reserves the REAL bottom
       * bar height + the device safe-area (token law — never a rem guess);
       * mobile gaps compacted to gap-4 (sm:gap-6 / desktop pt unchanged —
       * no desktop regression). */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-4 pb-nav-safe pt-6 sm:gap-6 md:pb-12 md:pt-10">
        {/* ---- greeting: one short line + neutral day-line (PG-01; no name —
         * no valid name data exists; no motivational slogans) ---- */}
        <header className="flex flex-col gap-1">
          <h1 className="text-h1 font-black text-indigo">{fa.home.greeting}</h1>
          <p className="text-body text-ink-soft">
            {dateLine} · {fa.home.lead}
          </p>
        </header>

        {/* ---- the recovery-readiness nudge (owner 2026-11-25): the honest
         * «activate one recovery door or a forgotten password loses the
         * account» warning, right on the dashboard ---- */}
        <RecoveryNudge />

        {/* ---- THE primary card — the single main CTA of the whole page ---- */}
        <article className="relative overflow-hidden rounded-md border-2 border-indigo bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-5 -end-5 grid size-20 place-items-center rounded-full bg-indigo text-indigo-mist"
          >
            <Compass aria-hidden className="size-8" />
          </span>
          <p className="text-caption font-bold uppercase tracking-[0.14em] text-ink-faint">{fa.home.primaryTitle}</p>
          <h2 className="mt-2 text-h2 font-black text-ink">
            {view.primary.stationTitleFa ?? view.primary.chapterTitleFa}
          </h2>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-ink-soft">
            {view.primary.chapterTitleFa ? <span>{view.primary.chapterTitleFa}</span> : null}
            {view.primary.estMinutes ? <span>{fa.home.minutesLine(view.primary.estMinutes)}</span> : null}
          </p>
          {view.primary.state === 'resume_expired' ? (
            <p className="mt-3 rounded-md border border-ai/40 bg-indigo-wash/60 px-4 py-2 text-small leading-[var(--leading-fa)] text-ink">
              {fa.home.primaryResumeExpiredNote}
            </p>
          ) : null}
          <Link
            href={view.primary.href}
            className="mt-5 flex min-h-14 w-fit items-center justify-center gap-3 rounded-md bg-indigo px-8 text-lead font-black text-paper shadow-[var(--shadow-primary-rest)] transition-[background-color,box-shadow,translate] hover:bg-indigo-deep hover:shadow-[var(--shadow-primary-hover)] hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-[var(--shadow-primary-active)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-shu"
          >
            {primaryLabel}
            <ArrowLeft aria-hidden className="size-5" />
          </Link>
        </article>

        {/* ---- secondary «درس بعدی» — only a DIFFERENT startable lesson ---- */}
        {view.nextLesson ? (
          <article className="rounded-md border-2 border-ink-faint bg-card p-5 sm:p-6">
            <h2 className="text-h3 font-bold text-ink">{fa.home.nextLessonTitle}</h2>
            <p className="mt-1 text-small leading-[var(--leading-fa)] text-ink-soft">{fa.home.nextLessonBody}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-body font-bold text-ink">
                {view.nextLesson.titleFa}
                <span className="ms-3 text-caption font-normal text-ink-soft">
                  {fa.home.minutesLine(view.nextLesson.estMinutes)}
                </span>
              </p>
              <Link
                href={view.nextLesson.href}
                className="flex h-12 items-center gap-2 rounded-md border-2 border-ink bg-paper px-5 text-body font-bold text-ink transition-colors hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              >
                {fa.home.nextLessonCta}
                <ArrowLeft aria-hidden className="size-4" />
              </Link>
            </div>
          </article>
        ) : null}

        {/* ---- review: HONEST states only (mission §3.2 — no fake counts).
         * Engine not integrated + enrolled cards exist → one quiet line;
         * brand-new learner → nothing (the primary CTA is the whole page). ---- */}
        {(reviewKindOverride === 'due' ? false : view.review.kind === 'queue_pending') ? (
          <p className="flex items-start gap-2.5 rounded-md border border-ink-faint bg-surface-warm px-4 py-3 text-small leading-[var(--leading-fa)] text-ink-soft">
            <Repeat2 aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-faint" />
            {fa.home.reviewQueuePending}
          </p>
        ) : reviewKindOverride === 'due' ? (
          /* Part-2 ج: the FSRS engine is LIVE and /review is the REAL queue
           * runner — the due state is now a one-click honest CTA with the real
           * count (ratings move the schedule; they are never a score). */
          <article className="flex flex-wrap items-center justify-between gap-3 rounded-md border-2 border-ink-faint bg-card p-5">
            <div className="flex flex-col gap-1">
              <p className="text-body font-bold text-ink">{fa.home.reviewDue(stats.totalDue ?? 0)}</p>
              <p className="text-caption text-ink-soft">
                {[
                  stats.kana.dueCards ? `${new Intl.NumberFormat('fa-IR').format(stats.kana.dueCards)} کانا` : null,
                  stats.vocab.dueCards ? `${new Intl.NumberFormat('fa-IR').format(stats.vocab.dueCards)} واژگان` : null,
                  stats.legacy.dueCards
                    ? `${new Intl.NumberFormat('fa-IR').format(stats.legacy.dueCards)} کارت درس`
                    : null,
                ]
                  .filter(Boolean)
                  .join(' · ') || fa.home.reviewEmpty}
              </p>
            </div>
            <Link
              href="/review"
              className="flex h-11 items-center gap-2 rounded-md bg-indigo px-5 text-body font-bold text-paper shadow-[var(--shadow-primary-rest)] transition-[background-color,box-shadow,translate] hover:bg-indigo-deep hover:shadow-[var(--shadow-primary-hover)] hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-[var(--shadow-primary-active)]"
            >
              {fa.home.reviewStartCta}
              <ArrowLeft aria-hidden className="size-4" />
            </Link>
          </article>
        ) : reviewKindOverride === 'empty' ? (
          <p className="rounded-md border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
            {fa.home.reviewEmpty}
          </p>
        ) : null}

        {/* ---- استمرار + هدف (CP-1/CP-2): the real-activity streak and the
         * daily goal side by side on desktop, stacked on mobile — two SEPARATE
         * concepts (استمرار ≠ هدف), both honest, never punitive. ---- */}
        <div className="grid gap-4 sm:grid-cols-2 sm:items-stretch">
          <StreakCard activity={activity} />
          <GoalCard activity={activity} dailyGoal={dailyGoal} dueNow={forecast?.dueNow ?? null} />
        </div>

        {/* ---- کارت واحد آفلاین (CP-5 → PROD-REMAINING CP22): the offline
         * LIFELINE — rendered ONLY when the REAL connection to the server is
         * lost (the health probe + engine evidence, never a click). When the
         * user is genuinely online the component itself returns null: the
         * box is REMOVED from the DOM entirely (not hidden, no empty card).
         * The /offline hub keeps its full surfaces. ---- */}
        <OfflineHomeBox />

        {/* FINAL-UX CP-5 — the standalone «پیشرفت یادگیری» card is REMOVED
         * from Home (the same facts live on /learn and /stats — one source,
         * no duplicate). The streak + goal row above and the forecast below
         * now carry the learning rhythm; the component, its data and the
         * other surfaces are untouched. */}

        {/* ---- مرورهای پیش‌رو (CP-3): the REAL FSRS dues projected onto the
         * learner's OWN local days — a forecast, never a promise; each Review
         * Item counted once; today's backlog kept OUT of the future buckets;
         * read-only; hidden (never faked) on a store outage. ---- */}
        {forecast ? <ForecastCard forecast={forecast} /> : null}

        {/* ---- درِ آمار کامل (CP-5, the owner's final item): the quiet closing
         * link — home keeps the SUMMARY, the detailed charts live on /stats.
         * A plain link row, NOT another card (the no-crowding law). ---- */}
        <div className="flex justify-center pb-2 pt-1">
          <Link
            href="/stats"
            className="flex h-11 items-center gap-2 rounded-md px-5 text-body font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            <BarChart3 aria-hidden className="size-4" />
            {fa.home.progressStatsLink}
            <ArrowLeft aria-hidden className="size-4" />
          </Link>
        </div>
      </main>

      {/*
       * TASK-HANASO-21 (OBS-010): the dev footer (/api/health + version) is
       * GONE from the learner-facing Home — operators read /api/health
       * directly; end users saw internal plumbing. No replacement needed:
       * the page ends with the honest progress summary above.
       */}
    </div>
  );
}
