import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsProfileStore, getVocabSrsStore } from '@/lib/poc/stores';
import { resolveReviewStats } from '@/modules/review/stats';
import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { resolveVocabSrsCardWithContext, type VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { VocabReviewRunner } from '@/app/review/vocab/vocab-review-runner';
import { VocabPrefsBar } from '@/app/review/vocab/vocab-prefs-bar';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';
import type { FsrsProfile } from '@/modules/kana-srs/engine';

/**
 * /review/vocab — VOCAB-SRS on the SHARED card engine (REVIEW-UNIFY).
 *
 * The per-facet queue (recognition / listening / active-recall / contextual /
 * writing / speaking — each scheduled independently for every word) renders
 * here through the SAME Anki loop as /review/kana — the same card engine, the
 * same rating system, the same session frame. Same honesty rules:
 *  - ratings are SCHEDULING data — never a score;
 *  - a queue entry whose word is not in the content registry is skipped at
 *    resolution (never rated, never a fake card);
 *  - the empty queue is the honest «nothing due today» state;
 *  - the SERVER pins the session (queue + pointer + reveal flag) so refresh
 *    resumes the same card on the same face (§7).
 *
 * REVIEW-UNIFY: the page resolves the learner's OWN FSRS profile (the real
 * per-button intervals) and the Knowledge Registry's kanji view (the §6
 * display policy) ONCE per request — the cards never re-derive them.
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
  let loadFailed = false;
  let sessionRevealed = false;
  let writingEnabled = true;
  let speakingEnabled = true;
  let kanjiDisplayEnabled = true;
  let profile: FsrsProfile | null = null;
  /* R4 (2026-12-10): the session counter counts PRIMARY review items (one per
   * word), never the facet turns. The queue still serves every method's slot;
   * the counter simply names the card the slot belongs to. */
  let primaryOrder: number[] = [];
  let primaryTotal = 0;
  try {
    const store = getVocabSrsStore();
    const now = new Date();
    /* ROOT-FIX §۲ + §۴: the controlled backfill (completed stations that
     * predate the vocab-srs build) + the live-merge reconcile — new words and
     * newly-due facets join the pinned session in REAL scheduler order.
     *
     * REVIEW-STABILITY (2026-12-09): ONE scan. The page previously swept the
     * cards table FOUR times (the reconcile's own queue + the explicit second
     * queue + countDue's re-scan + the stats read below) and read the two
     * facet preferences separately; now the queue, the TRUE uncapped due
     * count and BOTH preferences come from ONE listDueQueueWithCount read —
     * the same pure merge fed with the SAME entries. */
    await backfillReviewEnrollments(learnerId, now).catch(() => undefined);
    const {
      entries,
      writingEnabled: writing,
      speakingEnabled: speaking,
      kanjiDisplayEnabled: kanjiDisplay,
    } = await store.listDueQueueWithCount(learnerId, now, 50);
    const session = await store.reconcileSession(
      learnerId,
      () => store.listDueQueue(learnerId, now, 50),
      now,
      entries, // the SAME scan feeds the merge — no second sweep
    );
    sessionRevealed = session.revealed;
    // one ordinal per DISTINCT word, in the session's own order
    const ordinalByWord = new Map<string, number>();
    for (const entry of session.queue) {
      if (!ordinalByWord.has(entry.wordId)) ordinalByWord.set(entry.wordId, ordinalByWord.size + 1);
    }
    primaryTotal = ordinalByWord.size;
    const slice = session.queue.slice(session.position, session.position + 50);
    primaryOrder = slice.map((entry) => ordinalByWord.get(entry.wordId) ?? 0);
    const [profileRow, learnerKanji] = await Promise.all([
      getFsrsProfileStore()
        .get(learnerId)
        .catch(() => null),
      loadVocabLearnerKanji(learnerId),
    ]);
    writingEnabled = writing;
    speakingEnabled = speaking;
    kanjiDisplayEnabled = kanjiDisplay;
    profile = profileRow;
    // The pinned session's order is the deck (1:1 with the runner's pointer).
    const byEntry = new Map(entries.map((e) => [`${e.wordId}\u0000${e.facet}`, e]));
    cards = slice.map((entry) => {
      const q = byEntry.get(`${entry.wordId}\u0000${entry.facet}`);
      return resolveVocabSrsCardWithContext(
        {
          wordId: entry.wordId,
          facet: entry.facet,
          dueAt: q?.dueAt ?? now.toISOString(),
          isFocus: q?.isFocus ?? false,
          schedule: q?.schedule,
        },
        { profile, learnerKanji, now },
      ).card;
    });
  } catch (err) {
    console.error('[hanaso/vocab-review] page load failed', err);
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
      <main
        className="mx-auto grid min-h-[calc(100dvh-3.5rem)] w-full max-w-2xl grid-rows-[auto_1fr] gap-y-1 px-4 pb-16 pt-3 sm:pt-4 md:pb-6"
        data-review-page
      >
        {/* The page chrome (title + prefs) is ONE auto row; the runner owns the
            1fr row. A grid (not flex) gives the runner a DEFINITE height, so
            the stage's flex-1 truly fills the free space and the rating row
            stays on screen — the old flex column let the card's fallback
            height drive the stage and pushed the rating below the fold. */}
        <div>
          {/* ROOT-FIX §5 (Issue #247) — the session page's header is one compact
              row: the review session is about THE CARD, not a title block. */}
          <header className="mb-1">
            <h1 className="text-h3 font-black text-indigo" data-review-page-title>
              {fa.vocabReview.title}
            </h1>
          </header>
          {!loadFailed ? (
            <div className="mb-2">
              <VocabPrefsBar writing={writingEnabled} speaking={speakingEnabled} kanjiDisplay={kanjiDisplayEnabled} />
            </div>
          ) : null}
        </div>
        <VocabReviewRunner
          cards={cards}
          loadFailed={loadFailed}
          initialRevealed={sessionRevealed}
          writingEnabled={writingEnabled}
          speakingEnabled={speakingEnabled}
          kanjiDisplayEnabled={kanjiDisplayEnabled}
          primaryOrder={primaryOrder}
          primaryTotal={primaryTotal}
        />
      </main>
    </>
  );
}
