/**
 * HANASO — REVIEW SESSION VIEW (REVIEW-WRITING §3, 2026-12-13).
 *
 * THE ONE LOADER every review surface reads: Review All AND its filtered views
 * (Vocabulary / Kana / Kanji / Grammar / Phrases) call this function with a
 * different `filter`. It:
 *   1. ensures/reconciles the ONE pinned session (`review_all_sessions`) whose
 *      queue is the unified mixed queue (kana-srs + vocab-srs + legacy);
 *   2. takes the slice FROM THE MASTER POINTER (refresh resumes the same card)
 *      and, for a filtered view, keeps ONLY that category — the skipped
 *      other-category cards stay due and are served later by Review All;
 *   3. resolves each ref into the SAME card DTO the surface runner needs;
 *   4. computes the counter from the SAME slice (one primary item per kana /
 *      word / legacy card — never the facet turns).
 *
 * There is NO separate scheduler, queue, session or counter for a category:
 * a filter is a pure predicate over the one session.
 */
import { getFsrsProfileStore, getFsrsReviewStore, getReviewAllSessionStore, getVocabSrsStore } from '@/lib/poc/stores';
import { resolveKanaSrsCard } from '@/modules/kana-srs/resolve';
import { resolveVocabSrsCardWithContext } from '@/modules/vocab-srs/resolve';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { resolveReviewCardWithContext } from '@/modules/fsrs/item-registry';
import {
  buildUnifiedReviewQueue,
  categoryOfRef,
  primaryKeyOfRef,
  type ReviewCategory,
} from '@/modules/review/unified-queue';
import { reviewAllRefKey } from '@/modules/review/all-queue';
import type { AllRunnerEntry } from './all/all-review-runner';

export type ReviewFilter = ReviewCategory | 'all';

export interface ReviewSessionView {
  entries: AllRunnerEntry[];
  /** The ABSOLUTE session-queue index of each entry (for `advanceTo`). */
  absoluteIndices: number[];
  primaryOrder: number[];
  primaryTotal: number;
  sessionRevealed: boolean;
  /** True ONLY when this view's first entry IS the master pointer's current
   *  card (`slice[0]?.absIndex === session.position`). The ONE session's
   *  `revealed` flag belongs to THAT card, so a filtered view that starts past
   *  the master pointer (a different card) must neither persist nor apply a
   *  reveal — otherwise the master card shows pre-flipped on the next refresh. */
  canReveal: boolean;
  loadFailed: boolean;
}

/**
 * Load one view of the ONE review session.
 * @param filter `'all'` for Review All, or a category for a filtered view.
 */
export async function loadReviewSessionView(learnerId: string, filter: ReviewFilter): Promise<ReviewSessionView> {
  try {
    const now = new Date();
    const store = getReviewAllSessionStore();
    const session = await store.ensureSession(learnerId, now);
    const freshAll = await buildUnifiedReviewQueue(learnerId, now, 200);
    const freshByKey = new Map(freshAll.map((e) => [reviewAllRefKey(e), e]));

    const [profile, learnerKanji, vocabKanjiDisplay, legacyDue] = await Promise.all([
      getFsrsProfileStore()
        .get(learnerId)
        .catch(() => null),
      loadVocabLearnerKanji(learnerId),
      getVocabSrsStore()
        .kanjiDisplayEnabled(learnerId)
        .catch(() => true),
      getFsrsReviewStore()
        .listDueWithSchedule(learnerId, now, 50)
        .catch(() => []),
    ]);
    const legacyScheduleById = new Map(legacyDue.map((l) => [l.itemId, l]));

    // the slice starts AT the master pointer; a filtered view keeps only its
    // category and remembers each entry's ABSOLUTE index (advanceTo).
    const slice: Array<{ ref: (typeof session.queue)[number]; absIndex: number }> = [];
    for (let i = session.position; i < session.queue.length; i += 1) {
      const ref = session.queue[i]!;
      if (filter !== 'all' && categoryOfRef(ref) !== filter) continue;
      slice.push({ ref, absIndex: i });
    }

    // one ordinal per DISTINCT primary item, in the slice's own order
    const ordinalByKey = new Map<string, number>();
    for (const { ref } of slice) {
      const key = primaryKeyOfRef(ref);
      if (!ordinalByKey.has(key)) ordinalByKey.set(key, ordinalByKey.size + 1);
    }

    const entries: AllRunnerEntry[] = slice.map(({ ref }) => {
      const refKey = reviewAllRefKey(ref);
      if (ref.kind === 'kana') {
        const resolved = resolveKanaSrsCard(
          {
            kanaId: ref.id,
            dimension: (ref.slot ?? 'recognition') as Parameters<typeof resolveKanaSrsCard>[0]['dimension'],
            dueAt: now.toISOString(),
            isFocus: false,
            schedule: freshByKey.get(refKey)?.schedule as
              Parameters<typeof resolveKanaSrsCard>[0]['schedule'] | undefined,
          },
          now,
          profile,
        );
        return { kind: 'kana', refKey, kanaCard: resolved ?? undefined };
      }
      if (ref.kind === 'vocab') {
        const resolved = resolveVocabSrsCardWithContext(
          {
            wordId: ref.id,
            facet: (ref.slot ?? 'recognition') as Parameters<typeof resolveVocabSrsCardWithContext>[0]['facet'],
            dueAt: now.toISOString(),
            isFocus: false,
            schedule: freshByKey.get(refKey)?.schedule as
              Parameters<typeof resolveVocabSrsCardWithContext>[0]['schedule'] | undefined,
          },
          { profile, learnerKanji, now },
        );
        return { kind: 'vocab', refKey, vocabCard: resolved.card, vocabKanjiDisplay };
      }
      const legacyResolved = resolveReviewCardWithContext(
        ref.id,
        (ref.slot ?? 'w') as Parameters<typeof resolveReviewCardWithContext>[1],
        {
          schedule: legacyScheduleById.get(ref.id)?.schedule,
          now,
          profile,
        },
      );
      return { kind: 'legacy', refKey, legacyCard: legacyResolved };
    });

    // the pinned reveal belongs to the CURRENT card; a filtered view that
    // starts past the master pointer shows a DIFFERENT card → fresh face, and
    // it must not persist a reveal either (canReveal).
    const canReveal = slice[0]?.absIndex === session.position;
    const sessionRevealed = session.revealed && canReveal;

    return {
      entries,
      absoluteIndices: slice.map((s) => s.absIndex),
      primaryOrder: slice.map(({ ref }) => ordinalByKey.get(primaryKeyOfRef(ref)) ?? 0),
      primaryTotal: ordinalByKey.size,
      sessionRevealed,
      canReveal,
      loadFailed: false,
    };
  } catch (err) {
    console.error('[hanaso/review-session] view load failed', err);
    return {
      entries: [],
      absoluteIndices: [],
      primaryOrder: [],
      primaryTotal: 0,
      sessionRevealed: false,
      canReveal: false,
      loadFailed: true,
    };
  }
}
