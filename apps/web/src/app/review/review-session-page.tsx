/**
 * HANASO — REVIEW SESSION PAGE (REVIEW-WRITING §3, 2026-12-13).
 *
 * ONE page body for every review view. The route decides ONLY the filter:
 *   /review/all    → filter 'all'
 *   /review/vocab  → 'vocab'
 *   /review/kana   → 'kana'
 *   /review/kanji  → 'kanji'
 *   /review/grammar→ 'grammar'
 *   /review/idiom  → 'idiom'
 *   (/review/phrases is GONE — CP8's two-label law: its cards live under
 *    واژه/اصطلاح and the route permanent-redirects to /review/idiom.)
 * Every view reads the SAME pinned session, the SAME unified queue, the SAME
 * counters and the SAME card engine. There is no per-category runner, queue,
 * scheduler or session any more.
 */
import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { ReviewPageShell } from '@/components/review-card/review-page-shell';
import { resolveReviewStats } from '@/modules/review/stats';
import { AllReviewRunner } from './all/all-review-runner';
import { loadReviewSessionView, type ReviewFilter } from './session-view';

export async function ReviewSessionPage({ filter }: { filter: ReviewFilter }) {
  const nextPath = filter === 'all' ? '/review/all' : `/review/${filter}`;
  // The STUDY GATE: review is a study surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-nav-safe pt-10 md:pb-24">
          <StudyDoor next={nextPath} />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();
  const view = await loadReviewSessionView(learnerId, filter);
  const stats = await resolveReviewStats(learnerId, new Date()).catch(() => null);
  const accountDoor = await resolveAccountDoor();

  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={stats?.totalDue ?? null}
      />
      <ReviewPageShell>
        <AllReviewRunner
          entries={view.entries}
          loadFailed={view.loadFailed}
          initialIndex={0}
          primaryOrder={view.primaryOrder}
          primaryTotal={view.primaryTotal}
          absoluteIndices={view.absoluteIndices}
          filter={filter}
          canReveal={view.canReveal}
          initialRevealed={view.sessionRevealed}
        />
      </ReviewPageShell>
    </>
  );
}
