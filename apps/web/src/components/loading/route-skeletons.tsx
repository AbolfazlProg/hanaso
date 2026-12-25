/**
 * HANASO — the ROUTE-FIDELITY skeletons (UX/OFFLINE/PERF/REVIEW CP-1,
 * 2026-12-24).
 *
 * THE LAW (owner order CP-1): a skeleton must be a GHOST OF THE REAL PAGE —
 * the same containers, the same card shells, the same radii, borders, gaps
 * and grid rows the loaded page renders — never an independent «floating
 * box» layout. Each skeleton below is derived from its page's REAL class
 * strings (the source page is named in every component's doc-comment);
 * only the content is shimmer. Server components, zero client JS.
 *
 * The three generic primitives from OFFLINE-FIRST CP-8 stay exported (the
 * old loading.tsx files keep compiling during migration); every route now
 * renders its FIDELITY skeleton instead.
 */
import type { ReactNode } from 'react';

import { fa } from '@/messages/fa';

/** One shimmer line — the universal placeholder unit. */
function Line({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`ink-shimmer block rounded bg-surface-warm ${className}`} />;
}

/** A shimmer box (icon circles, buttons, chips). */
function Box({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`ink-shimmer block rounded bg-surface-warm ${className}`} />;
}

/** The shared page frame — mirrors each page's real <main> classes. */
function PageFrame({ mainClass, children }: { mainClass: string; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col" role="status" aria-label="در حال بارگذاری…">
      {/* the nav the loaded page renders — same top bar geometry. The brand
       * slot mirrors the REAL header since CP10: the seal mark + هاناسو +
       * the connection pip (a mark-size box, a wordmark line, a dot). */}
      <header className="sticky top-0 z-30 border-b-2 border-indigo bg-paper/95">
        <nav className="mx-auto flex h-14 w-full max-w-3xl items-center gap-1 px-4">
          <span className="me-auto flex items-center gap-2">
            <span aria-hidden className="ink-shimmer inline-block size-8 rounded-sm bg-surface-warm" />
            <Line className="h-4 w-12" />
            <span aria-hidden className="ink-shimmer inline-block size-2.5 rounded-full bg-surface-warm" />
          </span>
          <Line className="h-4 w-14" />
          <Line className="h-4 w-14" />
        </nav>
      </header>
      <main className={mainClass}>{children}</main>
    </div>
  );
}

/** The mobile bottom tab bar the loaded page reserves (pb-nav-safe mirror). */
function BottomBarGhost() {
  return (
    <div
      aria-hidden
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-indigo bg-paper/95 pb-nav-safe md:hidden"
    >
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-around px-4">
        <Box className="size-6 rounded-md" />
        <Box className="size-6 rounded-md" />
        <Box className="size-6 rounded-md" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ HOME — app/page.tsx */

/** Mirrors the home dashboard (app/page.tsx): greeting, the primary CTA
 *  card (rounded-md border-2 border-indigo p-5), the review row, the
 *  streak+goal grid (sm:grid-cols-2), the stats link. */
export function HomeRouteSkeleton() {
  return (
    <PageFrame mainClass="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-4 pb-nav-safe pt-6 sm:gap-6 md:pb-12 md:pt-10">
      <header className="flex flex-col gap-1">
        <Line className="h-7 w-36" />
        <Line className="h-4 w-64" />
      </header>

      {/* the primary card — the real one is rounded-md border-2 border-indigo */}
      <article className="relative overflow-hidden rounded-md border-2 border-indigo bg-card p-5 sm:p-6">
        <Line className="h-3 w-24" />
        <Line className="mt-3 h-7 w-2/3" />
        <Line className="mt-2 h-3 w-1/2" />
        <Box className="mt-5 min-h-14 w-32 rounded-md" />
      </article>

      {/* the review row card */}
      <article className="flex flex-wrap items-center justify-between gap-3 rounded-md border-2 border-ink-faint bg-card p-5">
        <span className="flex flex-col gap-1">
          <Line className="h-5 w-40" />
          <Line className="h-3 w-28" />
        </span>
        <Box className="h-11 w-28 rounded-md" />
      </article>

      {/* استمرار + هدف — the real grid is gap-4 sm:grid-cols-2 */}
      <div className="grid gap-4 sm:grid-cols-2 sm:items-stretch">
        <section className="rounded-md border-2 border-ink-faint bg-card p-4 sm:p-6">
          <span className="flex items-center gap-3">
            <Box className="size-11 rounded-full" />
            <span className="flex flex-col gap-1">
              <Line className="h-3 w-16" />
              <Line className="h-5 w-24" />
            </span>
          </span>
          <div className="mt-4 flex items-end justify-between gap-1.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <Box key={`st-${i}`} className="h-9 flex-1 rounded-full" />
            ))}
          </div>
        </section>
        <section className="rounded-md border-2 border-ink-faint bg-card p-4 sm:p-6">
          <span className="flex items-center gap-3">
            <Box className="size-11 rounded-full" />
            <span className="flex flex-col gap-1">
              <Line className="h-3 w-16" />
              <Line className="h-5 w-28" />
            </span>
          </span>
          <Box className="mt-4 h-2.5 w-full rounded-full" />
          <Line className="mt-3 h-3 w-2/3" />
        </section>
      </div>

      {/* the forecast card */}
      <section className="rounded-md border-2 border-ink-faint bg-card p-5">
        <Line className="h-4 w-32" />
        <div className="mt-4 grid grid-cols-7 gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Box key={`fc-${i}`} className="h-14 rounded-md" />
          ))}
        </div>
      </section>

      <div className="flex justify-center pb-2 pt-1">
        <Line className="h-4 w-40" />
      </div>
      <BottomBarGhost />
    </PageFrame>
  );
}

/* ------------------------------------------------- LEARN — app/learn/page.tsx + journey-home.tsx */

/** Mirrors the learning journey (components/curriculum/journey-home.tsx):
 *  the page header (caption + h1 + lead), the ACTIVE CHAPTER card
 *  (rounded-md border-2 border-indigo with the compass badge + CTA), the
 *  section tab strip (the active indigo tab + the outlined tab), the
 *  section panel with the station rows, and the section dot strip. */
export function LearnRouteSkeleton() {
  return (
    <PageFrame mainClass="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-6 px-4 pb-nav-safe pt-10 sm:pt-12 md:pb-12">
      <header className="flex flex-col gap-2">
        <Line className="h-3 w-28" />
        <Line className="h-8 w-40" />
        <Line className="h-4 w-2/3" />
      </header>

      {/* the ACTIVE CHAPTER card — the real one is rounded-md border-2
       *  border-indigo with the compass circle top-end + the CTA */}
      <article className="relative overflow-hidden rounded-md border-2 border-indigo bg-card p-5 sm:p-6">
        <span
          aria-hidden
          className="ink-shimmer pointer-events-none absolute -top-5 -end-5 grid size-20 place-items-center rounded-full bg-surface-warm"
        />
        <span className="flex flex-wrap items-center gap-2">
          <Line className="h-7 w-1/2" />
          <Box className="h-6 w-16 rounded-full" />
        </span>
        <Line className="mt-3 h-4 w-full" />
        <Line className="mt-2 h-4 w-4/5" />
        <Box className="mt-5 min-h-14 w-32 rounded-md" />
      </article>

      {/* the section tab strip — the active indigo tab + the outlined tab */}
      <div className="flex flex-wrap gap-2">
        <Box className="h-9 w-40 rounded-full" />
        <Box className="h-9 w-36 rounded-full" />
      </div>

      {/* the section journey panel — the real card shell */}
      <section className="flex flex-col overflow-hidden rounded-md border-2 border-indigo/40 bg-card shadow-card">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3">
          <Line className="h-5 w-32" />
          <Box className="h-6 w-16 rounded-full" />
        </div>
        <ul className="flex flex-col gap-2 border-t border-ink-faint/50 px-4 py-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <li
              key={`row-${i}`}
              className="flex min-h-12 flex-wrap items-center gap-2 rounded-md border border-ink-faint bg-paper px-4 py-2.5"
            >
              <Box className="h-6 w-6 rounded-full" />
              <span className="flex flex-1 flex-col gap-1">
                <Line className="h-4 w-1/2" />
                <Line className="h-3 w-1/3" />
              </span>
              <Box className="h-7 w-20 rounded-full" />
            </li>
          ))}
        </ul>
      </section>

      {/* the section dots */}
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Box key={`dot-${i}`} className="size-2.5 rounded-full" />
        ))}
      </div>
      <BottomBarGhost />
    </PageFrame>
  );
}

/* ------------------------------------- STATION — learn/[chapter]/journey/[station]/page.tsx */

/** Mirrors the STATION page: the sticky walk header (back button + titles
 *  + badge), the objective lead, the WALK PROGRESS bar, the runner's
 *  first block (the dialogue card with its speaker rows) and the walk
 *  controls row. NO site nav (immersive). */
export function StationRouteSkeleton() {
  return (
    <div role="status" aria-label="در حال بارگذاری…" className="min-h-dvh">
      <main className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 py-6 md:max-w-[50rem] lg:max-w-[64rem] xl:max-w-[72rem]">
        {/* the sticky walk header — the real one is border-b bg-paper/95 */}
        <header className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink-faint bg-paper/95 px-4 py-3 backdrop-blur">
          <Box className="h-11 w-24 rounded-md" />
          <div className="min-w-0 flex-1">
            <Line className="h-5 w-40" />
            <Line className="mt-1 h-3 w-28" />
          </div>
          <Box className="h-7 w-20 rounded-full" />
        </header>
        <div className="my-auto flex flex-col gap-6 py-8">
          <Line className="h-5 w-3/4" />
          {/* the walk progress — the runner's segmented bar */}
          <div className="flex h-2 items-stretch gap-1" aria-hidden>
            <Box className="flex-1 rounded-full" />
            <Box className="flex-1 rounded-full" />
            <Box className="flex-1 rounded-full" />
          </div>
          {/* the dialogue card shell — the runner's rounded-md bg-card p-5
           *  with the speaker rows (a circle + lines per line) */}
          <section className="flex flex-col gap-3 rounded-md border border-ink-faint bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <Line className="h-5 w-1/3" />
              <Box className="size-9 rounded-full" />
            </div>
            <div className="flex flex-col gap-2.5">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={`speaker-${i}`} className="flex items-start gap-2.5">
                  <Box className="size-9 shrink-0 rounded-full" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <Line className="h-4 w-2/3" />
                    <Line className="h-3 w-1/2" />
                  </span>
                </div>
              ))}
            </div>
          </section>
          {/* the walk controls row (the «ادامه» bar) */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Box className="min-h-12 w-32 rounded-md" />
            <Box className="h-11 w-24 rounded-md" />
          </div>
        </div>
      </main>
    </div>
  );
}

/* ---------------------------------------------------- REVIEW HUB — app/review/page.tsx */

/** Mirrors the review hub: the «مرور همه» primary door (rounded-lg
 *  border-2 border-indigo bg-indigo p-5), the category door rows, the
 *  library row, the offline box, the FSRS explainer. */
export function ReviewHubRouteSkeleton() {
  return (
    <PageFrame mainClass="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-nav-safe pt-10 md:pb-24">
      <header className="mb-6 flex flex-col gap-2">
        <Line className="h-8 w-32" />
        <Line className="h-4 w-64" />
      </header>
      <div className="flex flex-col gap-3">
        {/* the primary door — the real one is the indigo rounded-lg card */}
        <div className="relative overflow-hidden rounded-lg border-2 border-indigo bg-indigo p-5">
          <span className="flex items-center justify-between gap-2">
            <Line className="h-6 w-32" />
            <Box className="h-7 w-20 rounded-full" />
          </span>
          <Line className="mt-1 h-3 w-48" />
          <Box className="mt-3 h-10 w-28 rounded-md" />
        </div>
        {/* the category doors */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={`cat-${i}`} className="flex flex-col gap-1 rounded-lg border-2 border-indigo/30 bg-card p-5">
            <span className="flex items-center justify-between gap-2">
              <Line className="h-6 w-24" />
              <Box className="h-6 w-16 rounded-full" />
            </span>
            <Line className="h-3 w-2/3" />
            <Line className="h-3 w-1/3" />
          </div>
        ))}
        {/* the library door */}
        <div className="flex items-center justify-between gap-3 rounded-lg border-2 border-ink-faint/50 bg-card p-5">
          <span className="flex items-center gap-3">
            <Box className="size-11 rounded-md" />
            <span className="flex flex-col gap-1">
              <Line className="h-5 w-24" />
              <Line className="h-3 w-32" />
            </span>
          </span>
          <Box className="size-5 rounded" />
        </div>
        {/* the offline box */}
        <div className="flex flex-col gap-3 rounded-lg border-2 border-indigo/30 bg-card p-5">
          <Line className="h-5 w-36" />
          <div className="flex flex-wrap gap-2">
            <Box className="h-11 w-24 rounded-md" />
            <Box className="h-11 w-20 rounded-md" />
            <Box className="h-11 w-28 rounded-md" />
          </div>
        </div>
      </div>
      <BottomBarGhost />
    </PageFrame>
  );
}

/* ------------------------------------------------------- LIBRARY — app/library/page.tsx */

/** Mirrors the library: the title row, the tab pills, the search bar + the
 *  filter chip row, then the repository rows (rounded-lg cards). */
export function LibraryRouteSkeleton() {
  return (
    <PageFrame mainClass="mx-auto flex w-full max-w-2xl flex-col px-4 pb-nav-safe pt-4 sm:pt-6 md:pb-16">
      <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <Line className="h-6 w-28" />
        <Line className="hidden h-3 w-40 sm:block" />
      </header>
      <nav className="mb-4 flex flex-wrap gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Box key={`tab-${i}`} className="h-8 w-24 rounded-full" />
        ))}
      </nav>
      {/* the search bar (rounded-lg border-2) + the filter chips */}
      <div className="mb-3 flex flex-col gap-2">
        <Box className="flex h-11 items-center rounded-lg border-2 border-ink-faint/50 bg-card px-3" />
        <div className="flex flex-wrap gap-2">
          <Box className="h-9 w-24 rounded-full" />
          <Box className="h-9 w-20 rounded-full" />
          <Box className="h-9 w-28 rounded-full" />
          <Box className="h-9 w-24 rounded-full" />
          <Box className="h-9 w-20 rounded-full" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Box className="h-9 w-24 rounded-full" />
          <Box className="h-9 w-32 rounded-full" />
          <Box className="h-9 w-20 rounded-full" />
        </div>
      </div>
      <ul className="flex flex-col gap-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <li
            key={`lib-${i}`}
            className="flex w-full flex-col gap-1 rounded-lg border-2 border-ink-faint/30 bg-card p-4"
          >
            <span className="flex w-full items-center justify-between gap-2">
              <span className="flex min-w-0 flex-col gap-0.5">
                <Line className="h-4 w-24" />
                <Line className="h-3 w-36" />
              </span>
              <Box className="h-7 w-20 shrink-0 rounded-full" />
            </span>
            <Line className="h-3 w-2/3" />
          </li>
        ))}
      </ul>
      <BottomBarGhost />
    </PageFrame>
  );
}

/* ---------------------------------------------------------- STATS — app/stats/page.tsx */

/** Mirrors /stats: the page head + the Section cards (rounded-md border-2
 *  p-5) with the h2 row, the bar-chart ghosts, and the stat chips grid. */
export function StatsRouteSkeleton() {
  return (
    <PageFrame mainClass="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-4 pb-nav-safe pt-6 sm:px-6 md:pb-10">
      <header className="flex flex-col gap-1">
        <Line className="h-3 w-20" />
        <Line className="h-8 w-28" />
        <Line className="h-3 w-2/3" />
      </header>
      {Array.from({ length: 3 }).map((_, i) => (
        <section
          key={`stat-${i}`}
          className="flex flex-col gap-3 rounded-md border-2 border-ink-faint bg-card p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <Line className="h-5 w-32" />
            <Line className="h-3 w-16" />
          </div>
          {i === 0 ? (
            /* the 30-day bars */
            <div className="flex h-24 items-end gap-1">
              {Array.from({ length: 14 }).map((_, j) => (
                <Box key={`bar-${j}`} className="flex-1 rounded-t" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={`chip-${j}`} className="flex flex-col gap-1.5 rounded-md bg-surface-warm/60 p-3">
                  <Line className="h-3 w-12" />
                  <Line className="h-6 w-16" />
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
      <BottomBarGhost />
    </PageFrame>
  );
}

/* ------------------------------------------------------ SETTINGS — app/settings/page.tsx */

/** Mirrors /settings (POST-RELEASE CP12 — the FIDELITY rewrite): the real
 *  page is the categorized shell (FINAL-UX CP-7) — the category chips (real
 *  titles from the SAME fa.settingsCategories strings the loaded page uses)
 *  + the active panel (its h2 + the account category's THREE cards:
 *  profile form, learner id, security door) + the version section + the
 *  review CTA. Desktop mirrors the side-nav layout (md:w-56 + panel). */
export function SettingsRouteSkeleton() {
  const categories = [
    fa.settingsCategories.account,
    fa.settingsCategories.appearance,
    fa.settingsCategories.learning,
    fa.settingsCategories.notifications,
    fa.settingsCategories.interactions,
  ];
  return (
    <PageFrame mainClass="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 pb-nav-safe pt-10 md:pb-12">
      {/* the page header — h1 + lead */}
      <header className="flex flex-col gap-2">
        <Line className="h-8 w-32" />
        <Line className="h-4 w-72" />
      </header>

      {/* the categorized shell — nav chips + the active panel */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <nav
          aria-hidden
          className="flex shrink-0 gap-2 overflow-x-auto pb-1 md:sticky md:top-20 md:w-56 md:flex-col md:pb-0"
        >
          {categories.map((title, i) => (
            <span
              key={`cat-${i}`}
              className={[
                'flex min-h-11 shrink-0 items-center gap-2 rounded-md px-4 text-small font-bold md:w-full md:justify-start',
                i === 0 ? 'bg-indigo-wash text-indigo' : 'text-ink-soft',
              ].join(' ')}
            >
              <Box className="size-4 rounded" />
              {title}
            </span>
          ))}
        </nav>
        <div className="min-w-0 flex-1">
          {/* the active panel: its h2 + the account category's real cards */}
          <div className="flex flex-col gap-4">
            <h2 className="flex items-center gap-2 text-h3 font-black text-indigo">
              <Box className="size-4 rounded" />
              {categories[0]}
            </h2>
            {/* card 1 — the profile form: name label + input + save button */}
            <section className="flex flex-col gap-4 rounded-md border-2 border-ink-faint bg-card p-5">
              <span className="flex flex-col gap-1.5">
                <Line className="h-3 w-20" />
                <span className="ink-shimmer block h-11 w-full rounded-md bg-surface-warm" />
              </span>
              <span className="ink-shimmer block h-11 w-28 rounded-md bg-surface-warm" />
            </section>
            {/* card 2 — the learner id: title + mono id + hint */}
            <section className="flex flex-col gap-4 rounded-md border-2 border-ink-faint bg-card p-5">
              <Line className="h-4 w-24" />
              <Line className="h-3 w-40" />
              <Line className="h-3 w-2/3" />
            </section>
            {/* card 3 — the security door: title + hint + the door button */}
            <section className="flex flex-col gap-4 rounded-md border-2 border-ink-faint bg-card p-5">
              <Line className="h-4 w-20" />
              <Line className="h-3 w-2/3" />
              <span className="ink-shimmer block h-11 w-32 rounded-md bg-surface-warm" />
            </section>
          </div>
        </div>
      </div>

      {/* the version section */}
      <section className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-ink-faint bg-card p-4">
        <Line className="h-4 w-20" />
        <Line className="h-3 w-36" />
      </section>
      {/* the review CTA */}
      <span className="ink-shimmer block h-11 w-28 rounded-md bg-surface-warm" />
      <BottomBarGhost />
    </PageFrame>
  );
}
