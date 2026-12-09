import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsProfileStore, getFsrsReviewStore } from '@/lib/poc/stores';
import { resolveReviewCardWithContext } from '@/modules/fsrs/item-registry';
import { ReviewRunner } from '@/app/review/review-runner';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';

/** /review/legacy — the original FSRS runner (moved here by FIX-B): serves the
 *  genuinely non-kana legacy cards (grammar / expressions / s-line). Kana-only
 *  and vocab learners live on their own surfaces; this page only serves what
 *  the content registry resolves. Honesty rules unchanged (UX-AUDIT #134). */
export const dynamic = 'force-dynamic';

export default async function LegacyReviewPage() {
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-24 pt-10">
          <StudyDoor next="/review/legacy" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();
  /* ROOT-FIX §6 (Issue #247) — the due queue WITH each row's live FSRS Card +
   *  the learner's profile: the shared RatingButtons get the REAL per-button
   *  intervals (the same payload the kana/vocab queues carry). */
  let cards: ReturnType<typeof resolveReviewCardWithContext>[] = [];
  let loadFailed = false;
  try {
    const now = new Date();
    const store = getFsrsReviewStore();
    const [due, profile] = await Promise.all([
      store.listDueWithSchedule(learnerId, now, 50),
      getFsrsProfileStore()
        .get(learnerId)
        .catch(() => null),
    ]);
    cards = due.map((q) =>
      resolveReviewCardWithContext(q.itemId, q.kind, { schedule: q.schedule, now, profile }),
    );
  } catch {
    loadFailed = true;
  }

  const accountDoor = await resolveAccountDoor();

  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={null}
      />
      {/* ROOT-FIX §5 — compact header: the session is about the cards. */}
      <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-16 pt-4 sm:pt-6">
        <header className="mb-2">
          <h1 className="text-h3 font-black text-indigo">{fa.review.title}</h1>
        </header>
        <ReviewRunner cards={cards} loadFailed={loadFailed} />
      </main>
    </>
  );
}
