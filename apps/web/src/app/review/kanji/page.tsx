import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsProfileStore, getKanjiSrsStore } from '@/lib/poc/stores';
import { resolveReviewStats } from '@/modules/review/stats';
import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { resolveKanjiSrsCard, type KanjiSrsReviewCard } from '@/modules/kanji-srs/resolve';
import { loadKanjiLearnerContext } from '@/modules/kanji-srs/learner-view';
import { KanjiReviewRunner } from '@/app/review/kanji/kanji-review-runner';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { ReviewPageShell } from '@/components/review-card/review-page-shell';
import type { FsrsProfile } from '@/modules/kana-srs/engine';

/**
 * /review/kanji — KANJI-ADAPTIVE-SRS on the SHARED card engine.
 *
 * The kanji-level queue (meaning-recognition / vocabulary-reading /
 * active-writing — assessment facets of ONE FSRS card per kanji) renders here
 * through the SAME Anki loop as /review/kana and /review/vocab. Same
 * honesty rules:
 *  - ratings are SCHEDULING data — never a score;
 *  - a queue entry whose kanji or anchor words are not in the learner's
 *    taught content is skipped at resolution (never rated, never fake);
 *  - the empty queue is the honest «nothing due today» state;
 *  - the SERVER pins the session (queue + pointer + reveal flag) so refresh
 *    resumes the same card on the same facet — only an applied rating moves
 *    the pointer (§۶).
 *
 * The page resolves the learner's OWN FSRS profile (real per-button
 * intervals) and the kanji learner context (§۴ eligible anchor words + §۵
 * kanji view) ONCE per request — the cards never re-derive them.
 */
export const dynamic = 'force-dynamic';

export default async function KanjiReviewPage() {
  // The STUDY GATE: review is a study surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-24 pt-10">
          <StudyDoor next="/review/kanji" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();

  let cards: KanjiSrsReviewCard[] = [];
  let loadFailed = false;
  let sessionRevealed = false;
  let profile: FsrsProfile | null = null;
  /* the session counter counts PRIMARY review items (one per kanji), never
   * the facet turns. */
  let primaryOrder: number[] = [];
  let primaryTotal = 0;
  try {
    const store = getKanjiSrsStore();
    const now = new Date();
    /* the controlled backfill (completed kanji stations that predate this
     * build + the legacy kj-rec/kj-wri carry) — idempotent, then the
     * live-merge reconcile: new kanji and newly-due facets join the pinned
     * session in REAL scheduler order. ONE scan feeds both. */
    await backfillReviewEnrollments(learnerId, now).catch(() => undefined);
    const { entries } = await store.listDueQueueWithCount(learnerId, now, 50);
    const session = await store.reconcileSession(
      learnerId,
      () => store.listDueQueue(learnerId, now, 50),
      now,
      entries, // the SAME scan feeds the merge — no second sweep
    );
    sessionRevealed = session.revealed;
    // one ordinal per DISTINCT kanji, in the session's own order
    const ordinalByKanji = new Map<string, number>();
    for (const entry of session.queue) {
      if (!ordinalByKanji.has(entry.kanjiId)) ordinalByKanji.set(entry.kanjiId, ordinalByKanji.size + 1);
    }
    primaryTotal = ordinalByKanji.size;
    const slice = session.queue.slice(session.position, session.position + 50);
    primaryOrder = slice.map((entry) => ordinalByKanji.get(entry.kanjiId) ?? 0);
    const [profileRow, learnerCtx] = await Promise.all([
      getFsrsProfileStore()
        .get(learnerId)
        .catch(() => null),
      loadKanjiLearnerContext(learnerId),
    ]);
    profile = profileRow;
    // The pinned session's order is the deck (1:1 with the runner's pointer).
    const byEntry = new Map(entries.map((e) => [`${e.kanjiId}\u0000${e.facet}`, e]));
    cards = slice
      .map((entry) => {
        const q = byEntry.get(`${entry.kanjiId}\u0000${entry.facet}`);
        const resolved = resolveKanjiSrsCard(
          {
            kanjiId: entry.kanjiId,
            facet: entry.facet,
            dueAt: q?.dueAt ?? now.toISOString(),
            isFocus: q?.isFocus ?? false,
            schedule: q?.schedule,
          },
          { profile, learner: learnerCtx, now },
        );
        return resolved.resolved ? resolved.card : null;
      })
      .filter((c): c is KanjiSrsReviewCard => c !== null);
  } catch (err) {
    console.error('[hanaso/kanji-review] page load failed', err);
    loadFailed = true;
  }

  const accountDoor = await resolveAccountDoor();

  /* the nav badge is the ONE number; the runner chip stays kanji-scoped. */
  const stats = await resolveReviewStats(learnerId, new Date());
  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={stats.totalDue}
      />
      <ReviewPageShell>
        <KanjiReviewRunner
          cards={cards}
          loadFailed={loadFailed}
          initialRevealed={sessionRevealed}
          primaryOrder={primaryOrder}
          primaryTotal={primaryTotal}
        />
      </ReviewPageShell>
    </>
  );
}
