import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { resolveReviewStats, type ReviewStats } from '@/modules/review/stats';
import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { countChapterVocabCoverage } from '@/modules/review/coverage';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';
import { OfflineReviewSetup } from './offline-setup';
import { OfflineManager } from '@/components/offline/offline-manager';
import Link from 'next/link';
import { ArrowLeft, BookOpenText, Info, Layers } from 'lucide-react';

/**
 * /review — THE REVIEW HUB (ROOT-FIX mission §۳, 2026-12-08).
 *
 * The nav «مرور» lands HERE — never straight into a runner (the old nav
 * pointed at /review/kana, so the hub itself was unreachable). The hub is
 * the decision page: the primary «مرور همه» path over every ACTIVE
 * category, the five category doors (inactive ones honestly «به‌زودی» — no
 * fake counters, no synthetic cards), the card-repository door, and the
 * REAL FSRS logic explained (§۷ — no invented schedules).
 *
 * Every number on this page comes from resolveReviewStats — the ONE source
 * of truth shared with the nav badge, Home and the session pages (mission
 * §۵). The unit labels distinguish نوبت مرور (a facet slot) from کارت (a
 * logical card) — they are never mixed (§۵).
 *
 * The controlled backfill (mission §۲) runs best-effort here AND on
 * /review/vocab: completing a station before the vocab-srs build shipped
 * still gets its words on the learner's first hub visit — idempotent, so a
 * re-render can never duplicate a card or touch a schedule.
 */
export const dynamic = 'force-dynamic';

export default async function ReviewPage() {
  // The STUDY GATE (owner 2026-11-25): review is a study surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-nav-safe pt-10 md:pb-24">
          <StudyDoor next="/review" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();
  const now = new Date();

  /* The controlled backfill (§۲) — best-effort: a failure must never make
   * the hub unreachable; the stores report their own honest states. */
  try {
    await backfillReviewEnrollments(learnerId, now);
  } catch {
    // the category counts below are still the REAL post-failure state
  }

  const stats: ReviewStats = await resolveReviewStats(learnerId, now);
  const vocabCoverage = await countChapterVocabCoverage(learnerId).catch(() => null);

  const totalDue = stats.totalDue ?? 0;
  /* REVIEW-WRITING §3 — the Review All count is the SUM of the category
   * counts from ONE unified snapshot; the breakdown makes the ۸/۱۴/۰ split
   * explainable (۸ واژه + ۶ کارت کانجی/گرامر/عبارت). */
  const breakdown = (
    [
      ['kana', fa.reviewHub.kanaTitle, stats.kana.dueCards],
      ['vocab', fa.reviewHub.vocabTitle, stats.vocab.dueCards],
      ['kanji', 'مرور کانجی', stats.kanji.dueCards],
      ['grammar', 'مرور گرامر', stats.grammar.dueCards],
      ['idiom', 'مرور اصطلاحات', stats.idiom.dueCards],
      ['phrases', 'مرور عبارت‌ها', stats.phrases.dueCards],
      ['legacy', 'سایر', stats.legacy.dueCards],
    ] as const
  )
    .map(([key, label, count]) => ({ key, label, count: count ?? 0 }))
    .filter((b) => b.count > 0);
  const accountDoor = await resolveAccountDoor();
  const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

  const categoryCards: Array<{
    key: string;
    href: string | null;
    title: string;
    lead: string;
    enabled: boolean;
    dueCards: number | null;
    cardsTotal: number | null;
    extra?: string | null;
  }> = [
    {
      key: 'kana',
      href: '/review/kana',
      title: fa.reviewHub.kanaTitle,
      lead: fa.reviewHub.kanaLead,
      enabled: true,
      dueCards: stats.kana.dueCards,
      cardsTotal: stats.kana.cardsTotal,
    },
    {
      key: 'vocab',
      href: '/review/vocab',
      title: fa.reviewHub.vocabTitle,
      lead: fa.reviewHub.vocabLead,
      enabled: true,
      dueCards: stats.vocab.dueCards,
      cardsTotal: stats.vocab.cardsTotal,
      extra: vocabCoverage ? fa.reviewHub.vocabCoverage(vocabCoverage.enrolled, vocabCoverage.chapterTotal) : null,
    },
    {
      key: 'kanji',
      href: '/review/kanji',
      title: 'مرور کانجی',
      lead: fa.reviewHub.kanjiLead,
      enabled: true,
      dueCards: stats.kanji.dueCards,
      cardsTotal: stats.kanji.cardsTotal,
    },
    {
      key: 'grammar',
      href: '/review/grammar',
      title: 'مرور گرامر',
      lead: fa.reviewHub.grammarLead,
      enabled: true,
      dueCards: stats.grammar.dueCards,
      cardsTotal: stats.grammar.cardsTotal,
    },
    {
      key: 'idiom',
      href: '/review/idiom',
      title: 'مرور اصطلاحات',
      lead: fa.reviewHub.idiomLead,
      enabled: true,
      dueCards: stats.idiom.dueCards,
      cardsTotal: stats.idiom.cardsTotal,
    },
    {
      key: 'phrases',
      href: '/review/phrases',
      title: 'مرور عبارت‌ها و اصطلاحات',
      lead: fa.reviewHub.phrasesLead,
      enabled: true,
      dueCards: stats.phrases.dueCards,
      cardsTotal: stats.phrases.cardsTotal,
    },
  ];

  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={stats.totalDue}
      />
      <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-nav-safe pt-10 md:pb-24">
        <header className="mb-6 flex flex-col gap-2">
          <h1 className="text-h1 font-black text-indigo">{fa.reviewHub.title}</h1>
          <p className="text-lead text-ink-soft">{fa.reviewHub.lead}</p>
        </header>

        <div className="flex flex-col gap-3">
          {/* ——— مرور همه: the PRIMARY path (mission §۶) ——— */}
          <Link
            href="/review/all"
            className="group relative overflow-hidden rounded-2xl border-2 border-indigo bg-indigo p-5 text-paper shadow-card transition-colors hover:bg-indigo-deep"
            data-review-hub="all"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -end-6 -top-6 grid size-24 place-items-center rounded-full bg-paper/10"
            >
              <Layers aria-hidden className="size-10" />
            </span>
            <span className="flex items-center justify-between gap-2">
              <span className="text-h3 font-black">{fa.reviewHub.reviewAllTitle}</span>
              {totalDue > 0 ? (
                <span className="rounded-full bg-paper px-3 py-1 text-caption font-black text-indigo-deep">
                  {fa.reviewHub.dueCount(totalDue)}
                </span>
              ) : null}
            </span>
            <span className="mt-1 block text-small text-indigo-mist">{fa.reviewHub.reviewAllLead}</span>
            {breakdown.length > 0 ? (
              <span className="mt-1 block text-caption text-indigo-mist" data-review-hub="breakdown">
                {breakdown.map((b) => `${faNum(b.count)} ${b.label.replace(/^مرور /, '')}`).join(' · ')}
              </span>
            ) : null}
            <span className="mt-3 flex w-fit items-center gap-2 rounded-md bg-paper px-5 py-2.5 text-body font-black text-indigo transition-colors group-hover:bg-card">
              {totalDue > 0 ? fa.reviewHub.reviewAllCta : fa.reviewHub.emptyNote}
              <ArrowLeft aria-hidden className="size-4" />
            </span>
          </Link>

          {/* ——— دسته‌ها: real counters for the live engines, honest «به‌زودی»
              for the ones whose engine is not active yet (mission §۳ب) ——— */}
          {categoryCards.map((cat) =>
            cat.enabled ? (
              <Link
                key={cat.key}
                href={cat.href ?? '/review'}
                className="group flex flex-col gap-1 rounded-2xl border-2 border-indigo/30 bg-card p-5 shadow-card transition-colors hover:border-indigo hover:bg-indigo-wash"
                data-review-hub={cat.key}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-h3 font-black text-ink group-hover:text-indigo-deep">{cat.title}</span>
                  {cat.dueCards !== null && cat.dueCards > 0 ? (
                    <span className="rounded-full bg-indigo px-3 py-1 text-caption font-bold text-paper">
                      {fa.reviewHub.dueCount(cat.dueCards)}
                    </span>
                  ) : null}
                </span>
                <span className="text-small text-ink-soft">{cat.lead}</span>
                {cat.cardsTotal !== null && cat.cardsTotal > 0 ? (
                  <span className="text-caption text-ink-faint">
                    {faNum(cat.cardsTotal)} کارت در مخزن
                    {cat.dueCards === 0 ? ' — همه سرِ قرار نیستند' : ''}
                  </span>
                ) : null}
                {cat.extra ? <span className="text-caption text-ink-faint">{cat.extra}</span> : null}
              </Link>
            ) : (
              <div
                key={cat.key}
                aria-disabled
                className="flex flex-col gap-1 rounded-2xl border-2 border-dashed border-ink-faint/40 bg-surface-warm p-5 opacity-75"
                data-review-hub={`${cat.key}-soon`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-h3 font-black text-ink-soft">{cat.title}</span>
                  <span className="rounded-full border border-ink-faint/50 px-3 py-1 text-caption font-bold text-ink-soft">
                    {fa.reviewHub.categoryComingSoon}
                  </span>
                </span>
                <span className="text-small text-ink-soft">{cat.lead}</span>
              </div>
            ),
          )}

          {/* ——— مخزن کارت‌ها: the always-findable library door (mission §۳ج) ——— */}
          <Link
            href="/library"
            className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-ink-faint/50 bg-card p-5 shadow-card transition-colors hover:border-indigo hover:bg-indigo-wash"
            data-review-hub="library"
          >
            <span className="flex items-center gap-3">
              <span aria-hidden className="grid size-11 place-items-center rounded-xl bg-indigo-wash text-indigo-deep">
                <BookOpenText className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="text-h3 font-black text-ink group-hover:text-indigo-deep">
                  {fa.reviewHub.libraryCta}
                </span>
                <span className="text-small text-ink-soft">{fa.reviewHub.libraryLead}</span>
              </span>
            </span>
            <ArrowLeft aria-hidden className="size-5 shrink-0 text-indigo" />
          </Link>
        </div>

        {/* ——— PHASE-3 CP-2: prepare an offline review deck + sync the queue ——— */}
        <OfflineReviewSetup />

        {/* ——— OFFLINE-FIRST CP-2: the lesson download door + storage manager ——— */}
        <OfflineManager />

        {totalDue === 0 ? (
          <p className="mt-6 rounded-xl border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
            {fa.reviewHub.emptyNote}
          </p>
        ) : null}

        {/* ——— §۷: the REAL FSRS logic, honestly explained (PRE-RELEASE
            2026-12-19 — the owner-approved text, structured for mobile) ——— */}
        <details className="mt-8 rounded-2xl border border-ink-faint/40 bg-card px-5 py-4" data-fsrs-explainer>
          <summary className="flex cursor-pointer items-center gap-2 text-body font-bold text-indigo-deep">
            <Info aria-hidden className="size-4" />
            {fa.reviewHub.explainTitle}
          </summary>
          <div className="mt-3 flex flex-col gap-4 text-small leading-[var(--leading-fa)] text-ink-soft">
            <p>{fa.reviewHub.explainLead}</p>
            <div className="flex flex-col gap-1.5">
              <p className="font-bold text-ink">{fa.reviewHub.explainRatingsTitle}</p>
              <ul className="flex flex-col gap-1">
                {fa.reviewHub.explainRatings.map((line) => (
                  <li key={line} className="flex flex-col">
                    {line}
                  </li>
                ))}
              </ul>
              <p>{fa.reviewHub.explainInterval}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="font-bold text-ink">{fa.reviewHub.explainRepeatTitle}</p>
              <p>{fa.reviewHub.explainRepeat}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="font-bold text-ink">{fa.reviewHub.explainFacetsTitle}</p>
              <p>{fa.reviewHub.explainFacets}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="font-bold text-ink">{fa.reviewHub.explainSkipTitle}</p>
              <p>{fa.reviewHub.explainSkip}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="font-bold text-ink">{fa.reviewHub.explainUnitsTitle}</p>
              <ul className="flex flex-col gap-1">
                {fa.reviewHub.explainUnits.map((line) => (
                  <li key={line} className="flex flex-col">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </details>
      </main>
    </>
  );
}
