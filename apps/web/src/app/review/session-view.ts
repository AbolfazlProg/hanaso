/**
 * HANASO — REVIEW SESSION VIEW (REVIEW-WRITING §3, 2026-12-13; owner mission
 * 2026-12-14 «یک کارت اصلی، یک FSRS، یک Session Engine»).
 *
 * THE ONE LOADER every review surface reads: Review All AND its filtered views
 * (Vocabulary / Kana / Kanji / Grammar / Phrases) call this function with a
 * different `filter`. It:
 *   1. ensures/reconciles the ONE pinned session (`review_all_sessions`) whose
 *      queue is the unified mixed queue (kana-srs + vocab-srs + kanji-srs +
 *      legacy) — ONE queue entry per PRIMARY item (the served method is NOT
 *      identity);
 *   2. takes the slice FROM THE MASTER POINTER (refresh resumes the same card)
 *      and, for a filtered view, keeps ONLY that category — the other
 *      categories' cards stay due and are served later by Review All;
 *   3. resolves each ref into the SAME card DTO the surface runner needs —
 *      the METHOD comes from the Mode Selector's build-time choice on the
 *      fresh entry (`mode`), which is a pure function of the item's card
 *      state: deterministic on every load, so a refresh or a re-serve after
 *      a skip lands on the SAME method (a skip never advances the selection);
 *   4. computes the counter from the SAME slice (one primary item per entry —
 *      the facet-turn counting of the multi-turn era is gone by construction).
 *
 * There is NO separate scheduler, queue, session or counter for a category:
 * a filter is a pure predicate over the one session.
 */
import { getFsrsProfileStore, getFsrsReviewStore, getReviewAllSessionStore, getVocabSrsStore } from '@/lib/poc/stores';
import { resolveKanaSrsCard } from '@/modules/kana-srs/resolve';
import { resolveVocabSrsCardWithContext } from '@/modules/vocab-srs/resolve';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { resolveKanjiSrsCard } from '@/modules/kanji-srs/resolve';
import { resolveGrammarSrsCard } from '@/modules/grammar-srs/resolve';
import { resolveIdiomSrsCard } from '@/modules/idiom-srs/resolve';
import type { GrammarSrsMode } from '@/modules/grammar-srs/scheduler';
import type { IdiomSrsMode } from '@/modules/idiom-srs/scheduler';
import { resolveReviewCardWithContext } from '@/modules/fsrs/item-registry';
import { buildUnifiedReviewQueue, categoryOfRef, type ReviewCategory } from '@/modules/review/unified-queue';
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

    const entries: AllRunnerEntry[] = slice.map(({ ref }) => {
      const refKey = reviewAllRefKey(ref);
      const fresh = freshByKey.get(refKey);
      // the kanji queue entry's serialized FSRS card (the plain-object shape)
      const schedule = fresh?.schedule as
        | {
            state: number;
            stability: number;
            difficulty: number;
            due: Date;
            last_review?: Date | null;
            reps: number;
            lapses: number;
          }
        | undefined;
      if (ref.kind === 'kana') {
        const resolved = resolveKanaSrsCard(
          {
            kanaId: ref.id,
            dimension: (fresh?.mode ?? 'recognition') as Parameters<typeof resolveKanaSrsCard>[0]['dimension'],
            dueAt: now.toISOString(),
            isFocus: false,
            schedule: fresh?.schedule as Parameters<typeof resolveKanaSrsCard>[0]['schedule'] | undefined,
          },
          now,
          profile,
        );
        return { kind: 'kana', refKey, kanaCard: resolved ?? undefined, ...(fresh?.early ? { early: true } : {}) };
      }
      if (ref.kind === 'vocab') {
        const resolved = resolveVocabSrsCardWithContext(
          {
            wordId: ref.id,
            facet: (fresh?.mode ?? 'recognition') as Parameters<typeof resolveVocabSrsCardWithContext>[0]['facet'],
            dueAt: now.toISOString(),
            isFocus: false,
            schedule: fresh?.schedule as Parameters<typeof resolveVocabSrsCardWithContext>[0]['schedule'] | undefined,
          },
          { profile, learnerKanji, now },
        );
        return {
          kind: 'vocab',
          refKey,
          vocabCard: resolved.card,
          vocabKanjiDisplay,
          ...(fresh?.early ? { early: true } : {}),
        };
      }
      if (ref.kind === 'kanji') {
        /* KANJI-REVIEW 2026-12-18: the kanji's ONE card for the SERVED facet
         * — the facet comes from the fresh build's deterministic selector, so
         * a refresh or a re-serve after a skip lands on the SAME facet. The
         * per-learner kanji view rides in (the §٥ marker law on the reading
         * front). */
        const mode = (fresh?.mode ?? 'meaning') as Parameters<typeof resolveKanjiSrsCard>[1];
        const resolved = resolveKanjiSrsCard(ref.id, mode, {
          schedule,
          now,
          profile,
          learnerKanji,
        });
        return {
          kind: 'kanji',
          refKey,
          kanjiCard: resolved,
          kanjiContext: { kanjiId: ref.id, mode },
          ...(fresh?.early ? { early: true } : {}),
        };
      }
      if (ref.kind === 'grammar') {
        /* GRAMMAR-SRS (2026-12-16): the grammar's ONE card for the SERVED face
         * — the face comes from the fresh build's deterministic selector, so
         * a refresh or a re-serve after a skip lands on the SAME face. */
        const mode = (fresh?.mode ?? 'recall') as GrammarSrsMode;
        const resolved = resolveGrammarSrsCard(ref.id, mode, { schedule, now, profile });
        return {
          kind: 'grammar',
          refKey,
          grammarCard: resolved,
          grammarContext: { grammarId: ref.id, mode },
          ...(fresh?.early ? { early: true } : {}),
        };
      }
      if (ref.kind === 'idiom') {
        /* IDIOM-SRS (2026-12-19): the idiom's ONE card for the SERVED face
         * (ja-meaning / meaning-ja) — deterministic on every load, so a refresh
         * or a re-serve after a skip lands on the SAME face. */
        const mode = (fresh?.mode ?? 'ja-meaning') as IdiomSrsMode;
        const resolved = resolveIdiomSrsCard(ref.id, mode, { schedule, now, profile });
        return {
          kind: 'idiom',
          refKey,
          idiomCard: resolved,
          idiomContext: { idiomId: ref.id, mode },
          ...(fresh?.early ? { early: true } : {}),
        };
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

    /* ONE entry per primary item (the engines emit one per due occasion and
     * the ref identity is the item) — the counter is the slice itself. */
    return {
      entries,
      absoluteIndices: slice.map((s) => s.absIndex),
      primaryOrder: slice.map((_, i) => i + 1),
      primaryTotal: entries.length,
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
