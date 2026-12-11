import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsProfileStore, getKanaSrsStore } from '@/lib/poc/stores';
import { resolveReviewStats } from '@/modules/review/stats';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import { resolveKanaSrsCard, type KanaSrsReviewCard } from '@/modules/kana-srs/resolve';
import { KanaReviewRunner } from '@/app/review/kana/kana-review-runner';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';

/**
 * /review/kana — KANA-SRS (2026-12-05): the NEW kana review surface.
 *
 * The per-dimension queue (recognition / listening / writing / speaking each
 * scheduled independently for every character) renders here through the real
 * Anki loop. This page follows the same honesty rules as /review:
 *  - ratings are SCHEDULING data — never a score;
 *  - a queue entry whose kana is not in the registry is skipped at resolution
 *    (never rated, never a fake card);
 *  - the empty queue is the honest «nothing due» state.
 */
export const dynamic = 'force-dynamic';

export default async function KanaReviewPage() {
  // The STUDY GATE: review is a study surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        {/* V8: review is a review surface — the nav's underline now points
            at «مرور» here (was hardcoded 'learn': the owner never saw the
            active underline on the review page). */}
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-24 pt-10">
          <StudyDoor next="/review/kana" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();

  let queue: {
    kanaId: string;
    dimension: 'recognition' | 'listening' | 'writing' | 'speaking';
    dueAt: string;
    isFocus: boolean;
    schedule?: Parameters<typeof resolveKanaSrsCard>[0]['schedule'];
  }[] = [];
  let loadFailed = false;
  // KANA-REVIEW-V6 §7: the SERVER-side session pins the queue + active card +
  // reveal flag, so a refresh resumes the SAME card on the SAME face.
  let sessionRevealed = false;
  let profile: FsrsProfile | null = null;
  /* R4 (2026-12-10): the session counter counts PRIMARY items (one per kana),
   * never the four dimension turns. */
  let primaryOrder: number[] = [];
  let primaryTotal = 0;
  try {
    const store = getKanaSrsStore();
    // V9: the learner's personalization row — the previews and the page's
    // resolved intervals come from the learner's OWN engine parameters.
    profile = await getFsrsProfileStore().get(learnerId);
    const now = new Date();
    // one-time legacy carry (idempotent — retired rows never re-migrate)
    await store.migrateLegacyKanaCards(learnerId, now);

    /* ROOT-FIX §۴ (owner mission 2026-12-08): the pinned session MERGES with
     * the live queue on every load — the current card survives when still
     * valid, stale entries drop, and newly-due entries (new enrollments AND
     * intraday minute-steps) join in REAL scheduler order. Reconcile is a
     * pure (pinned, fresh) merge — refresh can never consume a card or
     * duplicate entries.
     *
     * REVIEW-STABILITY (2026-12-09): ONE scan. The page previously swept the
     * cards table FOUR times (the reconcile's own queue + the explicit second
     * queue + countDue's re-scan + the stats read below); now the queue, the
     * TRUE uncapped due count and the reconcile's fresh input all come from
     * ONE listDueQueueWithCount read — the same pure merge fed with the SAME
     * entries (identical meaning, one table sweep saved). */
    const { entries } = await store.listDueQueueWithCount(learnerId, now, 50);
    const session = await store.reconcileSession(
      learnerId,
      () => store.listDueQueue(learnerId, new Date(), 50),
      now,
      entries, // the SAME scan feeds the merge — no second sweep
    );

    // resolve ONLY the cards the pinned session still has ahead of it;
    // entries already rated in this session (position < i) are done
    const liveEntries = session.queue.slice(session.position);
    const byKey = new Map(entries.map((e) => [`${e.kanaId}\u0000${e.dimension}`, e]));
    queue = liveEntries.map((sq) => {
      const e = byKey.get(`${sq.kanaId}\u0000${sq.dimension}`);
      return {
        kanaId: sq.kanaId,
        dimension: sq.dimension,
        dueAt: e?.dueAt ?? new Date().toISOString(),
        isFocus: e?.isFocus ?? false,
        // KANA-REVIEW-V3: carry the dimension's FSRS Card so resolve() can
        // precompute the REAL per-button intervals server-side.
        ...(e?.schedule ? { schedule: e.schedule } : {}),
      };
    });
    sessionRevealed = session.revealed;
    // one ordinal per DISTINCT kana, in the session's own order
    const ordinalByKana = new Map<string, number>();
    for (const entry of session.queue) {
      if (!ordinalByKana.has(entry.kanaId)) ordinalByKana.set(entry.kanaId, ordinalByKana.size + 1);
    }
    primaryTotal = ordinalByKana.size;
    primaryOrder = liveEntries.map((entry) => ordinalByKana.get(entry.kanaId) ?? 0);
  } catch (err) {
    console.error('[hanaso/kana-review] page load failed', err);
    loadFailed = true;
  }

  const profileRef: FsrsProfile | null = profile ?? null;
  const cards = queue
    .map((q) => resolveKanaSrsCard(q, new Date(), profileRef))
    .filter((c): c is KanaSrsReviewCard => c !== null);
  const accountDoor = await resolveAccountDoor();

  /* ROOT-FIX §۵: the nav badge is the ONE number (all active categories);
   * the runner's own chip keeps the kana-scoped count. */
  const stats = await resolveReviewStats(learnerId, new Date());
  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={stats.totalDue}
      />
      {/* KANA-REVIEW-V3 §5 (no-scroll): the page header folds to ONE compact row
          and the vertical padding shrinks — header + card + four buttons must
          fit a normal viewport WITHOUT scrolling. */}
      <main className="mx-auto grid min-h-[calc(100dvh-3.5rem)] w-full max-w-2xl grid-rows-[auto_1fr] gap-y-1 px-4 pb-16 pt-3 sm:pt-4 md:pb-6">
        <header className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-h3 font-black text-indigo">{fa.kanaReview.title}</h1>
          <p className="hidden text-small text-ink-soft sm:block">{fa.kanaReview.leadShort}</p>
        </header>
        <KanaReviewRunner
          cards={cards}
          loadFailed={loadFailed}
          initialRevealed={sessionRevealed}
          primaryOrder={primaryOrder}
          primaryTotal={primaryTotal}
        />
      </main>
    </>
  );
}
