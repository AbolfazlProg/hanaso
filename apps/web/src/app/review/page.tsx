import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsReviewStore, getKanaSrsStore } from '@/lib/poc/stores';
import { resolveReviewCard } from '@/modules/fsrs/item-registry';
import { ReviewRunner } from '@/app/review/review-runner';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';
import { redirect } from 'next/navigation';

/**
 * /review — Part-2 ج: the REAL FSRS daily review runner.
 *
 * The engine went live with the owner-pass (app.fsrs_cards + app.fsrs_revlogs,
 * GET /api/review/queue · POST /api/review) — but no UI ever served the queue,
 * so the honest home-badge branch rendered «the route does not exist yet».
 * This page is that route: the learner's actual due cards, rated through the
 * idempotent submission API.
 *
 * KANA-REVIEW-V2 follow-up (owner field report 2026-12-05): every current
 * review item IS a kana card, and the kana system moved to the per-dimension
 * KANA-SRS runner at /review/kana. A learner landing HERE would meet the
 * legacy fsrs surface — the redesigned card was effectively unreachable.
 * Policy: if the learner has NO non-kana legacy cards, /review forwards to
 * /review/kana (the old runner stays for genuinely non-kana content later;
 * the legacy-kn migration runs there so the counts agree).
 *
 * Honesty rules kept intact (UX-AUDIT #134 — the RESOLVER IS THE CONTRACT):
 *  - ratings are SCHEDULING data (again/hard/good/easy → FSRS grades) — never
 *    a score, never a rank (the no-score principle);
 *  - an item the content registry cannot resolve renders an honest unknown
 *    card that CANNOT BE RATED (skip only — the learner never rates an
 *    invisible card again);
 *  - the empty queue is the honest «nothing due today» state.
 */
export const dynamic = 'force-dynamic';

export default async function ReviewPage() {
  // The STUDY GATE (owner 2026-11-25): review is a study surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="learn" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-24 pt-10">
          <StudyDoor next="/review" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();

  // Forward kana-only learners to the per-dimension runner (see header note).
  // A store failure must never trap the learner on the legacy surface — the
  // forward only needs the NON-kana count, so a failed count reads as 0.
  let nonKanaDue = 0;
  try {
    const legacy = await getFsrsReviewStore().listDue(learnerId, new Date(), 200);
    nonKanaDue = legacy.filter((c) => c.kind !== 'kn' && c.kind !== 'kn-migrated').length;
  } catch {
    nonKanaDue = 0;
  }
  if (nonKanaDue === 0) {
    // Best-effort one-time legacy carry so both surfaces agree on the count
    // (the same idempotent migration /review/kana runs; failures are ignored —
    // the kana queue endpoint retries it anyway).
    try {
      await getKanaSrsStore().migrateLegacyKanaCards(learnerId, new Date());
    } catch {
      // ignore — /review/kana retries the idempotent migration
    }
    redirect('/review/kana');
  }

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
        active="learn"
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
