import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsReviewStore } from '@/lib/poc/stores';
import { resolveReviewCard } from '@/modules/fsrs/item-registry';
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
  let queue: { itemId: string; kind: string; dueAt: string }[] = [];
  let dueCount = 0;
  let loadFailed = false;
  try {
    const store = getFsrsReviewStore();
    const [due, count] = await Promise.all([
      store.listDue(learnerId, new Date(), 50),
      store.countDue(learnerId, new Date()),
    ]);
    queue = due.map((d) => ({ itemId: d.itemId, kind: d.kind, dueAt: d.dueAt }));
    dueCount = count;
  } catch {
    loadFailed = true;
  }

  const cards = queue.map((q) => resolveReviewCard(q.itemId, q.kind));
  const accountDoor = await resolveAccountDoor();

  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={dueCount}
      />
      <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-24 pt-10">
        <header className="mb-6 flex flex-col gap-2">
          <h1 className="text-h1 font-black text-indigo">{fa.review.title}</h1>
          <p className="text-lead text-ink-soft">{fa.review.lead}</p>
        </header>
        <ReviewRunner cards={cards} dueCount={dueCount} loadFailed={loadFailed} />
      </main>
    </>
  );
}
