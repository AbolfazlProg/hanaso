import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsProfileStore, getVocabSrsStore } from '@/lib/poc/stores';
import { resolveReviewStats } from '@/modules/review/stats';
import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { resolveVocabSrsCard, type VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';
import { VocabReviewRunner } from '@/app/review/vocab/vocab-review-runner';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';

/**
 * /review/vocab — VOCAB-SRS (2026-12-07): the vocabulary review surface.
 *
 * The per-facet queue (recognition / listening / active-recall / contextual /
 * writing each scheduled independently for every word) renders here through
 * the same Anki loop as /review/kana. Same honesty rules:
 *  - ratings are SCHEDULING data — never a score;
 *  - a queue entry whose word is not in the content registry is skipped at
 *    resolution (never rated, never a fake card);
 *  - the empty queue is the honest «nothing due today» state;
 *  - the SERVER pins the session (queue + pointer + reveal flag) so refresh
 *    resumes the same card on the same face (§7).
 */
export const dynamic = 'force-dynamic';

export default async function VocabReviewPage() {
  // The STUDY GATE: review is a study surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-24 pt-10">
          <StudyDoor next="/review/vocab" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();

  let cards: VocabSrsReviewCard[] = [];
  let dueCount = 0;
  let loadFailed = false;
  let sessionRevealed = false;
  let writingEnabled = true;
  try {
    const store = getVocabSrsStore();
    const now = new Date();
    const buildQueue = () => store.listDueQueue(learnerId, now, 50);
    /* ROOT-FIX §۲ + §۴: the controlled backfill (completed stations that
     * predate the vocab-srs build) + the live-merge reconcile — new words and
     * newly-due facets join the pinned session in REAL scheduler order. */
    await backfillReviewEnrollments(learnerId, now).catch(() => undefined);
    const session = await store.reconcileSession(learnerId, buildQueue, now);
    sessionRevealed = session.revealed;
    const [queue, count, writing] = await Promise.all([
      store.listDueQueue(learnerId, now, 50),
      store.countDue(learnerId, now),
      store.writingEnabled(learnerId),
    ]);
    writingEnabled = writing;
    // The pinned session's order is the deck (1:1 with the runner's pointer).
    const byEntry = new Map(queue.map((e) => [`${e.wordId}\u0000${e.facet}`, e]));
    cards = session.queue.slice(session.position, session.position + 50).map((entry) => {
      const q = byEntry.get(`${entry.wordId}\u0000${entry.facet}`);
      return resolveVocabSrsCard({
        wordId: entry.wordId,
        facet: entry.facet,
        dueAt: q?.dueAt ?? now.toISOString(),
        isFocus: q?.isFocus ?? false,
        schedule: q?.schedule,
      }).card;
    });
    dueCount = count;
  } catch {
    loadFailed = true;
  }

  const accountDoor = await resolveAccountDoor();

  /* ROOT-FIX §۵: the nav badge is the ONE number; the runner chip stays
   * vocab-scoped. */
  const stats = await resolveReviewStats(learnerId, new Date());
  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={stats.totalDue}
      />
      <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-24 pt-10">
        <header className="mb-6 flex flex-col gap-2">
          <h1 className="text-h1 font-black text-indigo">{fa.vocabReview.title}</h1>
          <p className="text-lead text-ink-soft">{fa.vocabReview.leadShort}</p>
        </header>
        <VocabReviewRunner
          cards={cards}
          dueCount={dueCount}
          loadFailed={loadFailed}
          initialRevealed={sessionRevealed}
          writingEnabled={writingEnabled}
        />
      </main>
    </>
  );
}
