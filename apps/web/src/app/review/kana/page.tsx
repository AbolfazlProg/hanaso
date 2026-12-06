import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getKanaSrsStore } from '@/lib/poc/stores';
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
  let dueCount = 0;
  let loadFailed = false;
  // KANA-REVIEW-V6 §7: the SERVER-side session pins the queue + active card +
  // reveal flag, so a refresh resumes the SAME card on the SAME face.
  let sessionRevealed = false;
  try {
    const store = getKanaSrsStore();
    const now = new Date();
    // one-time legacy carry (idempotent — retired rows never re-migrate)
    await store.migrateLegacyKanaCards(learnerId, now);

    /** The due queue, resolved fresh (focus-first, same-due ordering). */
    const buildQueue = () => store.listDueQueue(learnerId, new Date(), 50);
    // ensureSession ONLY builds when absent — refresh returns the pinned
    // session untouched (no reshuffle, no card consumed).
    const session = await store.ensureSession(learnerId, buildQueue, now);

    // resolve ONLY the cards the pinned session still has ahead of it;
    // entries already rated in this session (position < i) are done
    const liveEntries = session.queue.slice(session.position);
    const entries = liveEntries.length > 0 ? await buildQueue() : [];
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
    const count = await store.countDue(learnerId, now);
    dueCount = count;
    sessionRevealed = session.revealed;
  } catch {
    loadFailed = true;
  }

  const cards = queue.map((q) => resolveKanaSrsCard(q)).filter((c): c is KanaSrsReviewCard => c !== null);
  const accountDoor = await resolveAccountDoor();

  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={dueCount}
      />
      {/* KANA-REVIEW-V3 §5 (no-scroll): the page header folds to ONE compact row
          and the vertical padding shrinks — header + card + four buttons must
          fit a normal viewport WITHOUT scrolling. */}
      <main className="mx-auto flex w-full max-w-2xl flex-col px-4 pb-16 pt-4 sm:pt-6">
        <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-h3 font-black text-indigo">{fa.kanaReview.title}</h1>
          <p className="hidden text-small text-ink-soft sm:block">{fa.kanaReview.leadShort}</p>
        </header>
        <KanaReviewRunner cards={cards} dueCount={dueCount} loadFailed={loadFailed} initialRevealed={sessionRevealed} />
      </main>
    </>
  );
}
