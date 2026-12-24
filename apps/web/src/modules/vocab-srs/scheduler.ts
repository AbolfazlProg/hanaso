/**
 * HANASO — VOCAB-SRS WORD-LEVEL SRS (owner missions 2026-12-11 «Word-Level SRS»
 * + 2026-12-14 «اصلاح معماری اصلی Review و یکپارچه‌سازی Mode Selector»).
 *
 * THE ARCHITECTURAL LAW (unchangeable):
 *   ONE word = ONE Review Item = ONE FSRS Card = ONE primary due date.
 *
 * The six review methods (recognition / listening / active-recall /
 * contextual / writing / speaking) are NOT independent cards and do NOT own
 * FSRS schedules. They are the ASSESSMENT MODES of that one card. FSRS decides
 * WHEN the word is reviewed; the Mode Selector decides WHICH method measures
 * it on that occasion. The two systems are deliberately separate:
 *
 *   layer 1 — FSRS (applyVocabSrsReview → the generic applyModeReview): the
 *             four Anki buttons advance the word's single schedule. Every
 *             rating, whatever the mode, updates the SAME card. Again moves
 *             the card into Relearning — never a second card.
 *   layer 2 — Coverage + Adaptive Mode Selection (predictNextFacet → the
 *             generic predictNextMode): the first cycle experiences every
 *             valid method in the canonical order; afterwards the mode with
 *             the real weakness history is selected more often.
 *
 * THE QUEUE LAW (2026-12-14): the queue carries exactly ONE entry per word
 * per due occasion — one display, ONE active method. Coverage turns respect
 * the FSRS due gate (a New word is due immediately, so its first turn
 * happens right away; each rated turn then waits for the word's own
 * schedule). The user is never forced through all six methods back-to-back.
 *
 * This file is the VOCAB ADAPTER over the generic law in
 * `modules/review/mode-engine.ts` — it contributes the word's mode list, its
 * labels and its validity gate (prefs + the word's own audio). A new content
 * type adds exactly such an adapter + a renderer; it never adds a scheduler,
 * an FSRS queue or a session engine.
 */
import { createEmptyCard, type Card } from '@/modules/fsrs';
import type { FsrsRating } from '@/modules/fsrs/integration';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import {
  applyModeReview,
  buildModeQueue,
  derivedPhase as derivedModePhase,
  ensureCoverageModes,
  modeBandPriority,
  modeCoverageComplete,
  modeSelectionNeed,
  modeWeakness,
  normalizeModePerf,
  predictNextMode,
  selectAdaptiveMode,
  type ModeBand,
  type ModePerf,
  type ModeQueueReason,
} from '@/modules/review/mode-engine';

/* ------------------------------------------------------------------ facets */

/**
 * The SIX review modes of one word — IN THE COVERAGE ORDER the mission
 * defines: ۱. تشخیص دیداری و خواندن ۲. تشخیص شنیداری ۳. یادآوری فعال از
 * فارسی به ژاپنی ۴. کاربرد در جمله و موقعیت ۵. نوشتن مرحله‌ای ۶. گفتاری.
 * The array order IS the canonical order; do not reorder.
 */
export const VOCAB_SRS_FACETS = [
  'recognition',
  'listening',
  'active-recall',
  'contextual',
  'writing',
  'speaking',
] as const;

export type VocabSrsFacet = (typeof VOCAB_SRS_FACETS)[number];

export const VOCAB_SRS_FACET_LABELS_FA: Record<VocabSrsFacet, string> = {
  recognition: 'تشخیص دیداری — از شکل واژه به معنا',
  listening: 'شنیداری — از صدا به واژه',
  'active-recall': 'یادآوری فعال — از معنی به واژه',
  contextual: 'کاربرد در جمله — جای خالی',
  writing: 'نوشتن — ترتیب حروف/خطوط',
  speaking: 'گفتاری — تلفظ و خودارزیابی',
};

/** Persian task instruction on the front (the front's ONLY guidance). */
export const VOCAB_SRS_FACET_TASK_FA: Record<VocabSrsFacet, string> = {
  recognition: 'این واژه را ببین و معنی و خوانش آن را به یاد بیاور.',
  listening: 'صدا را گوش کن و واژه و معنی آن را به یاد بیاور.',
  'active-recall': 'معنی را ببین و معادل ژاپنی آن را به یاد بیاور.',
  contextual: 'واژهٔ مناسب جای خالی را به یاد بیاور.',
  writing: 'این واژه را حرف‌به‌حرف با ترتیب درست بنویس.',
  speaking: 'واژه را با صدای بلند بگو؛ صدایت را ضبط کن و با نمونهٔ مرجع بسنج.',
};

/** The contextual mode's SITUATIONAL round swaps the cloze wording — the
 *  front's single task line must describe the served template, never both. */
export const VOCAB_SRS_CONTEXTUAL_SITUATIONAL_TASK_FA = 'این موقعیت را بخوان و واژهٔ مناسب را به یاد بیاور.';

/** Reading-side modes (writing/speaking are opt-in via the learner's
 *  settings — skip/disable is never a grade, never a penalty). */
export const VOCAB_SRS_READING_FACETS: readonly VocabSrsFacet[] = [
  'recognition',
  'listening',
  'active-recall',
  'contextual',
];

/** Modes whose card front shows the WORD ITSELF (the leak rule's exception
 *  set — nothing that answers the question may ride these fronts). speaking
 *  is a production exercise: the word and meaning are the PROMPT, not the
 *  answer. */
export const VOCAB_SRS_WORD_VISIBLE_FACETS: readonly VocabSrsFacet[] = ['speaking'];

export function isVocabSrsFacet(value: string): value is VocabSrsFacet {
  return (VOCAB_SRS_FACETS as readonly string[]).includes(value);
}

/** The canonical mode position (the Coverage order index). */
export const VOCAB_SRS_FACET_INDEX: Record<VocabSrsFacet, number> = Object.fromEntries(
  VOCAB_SRS_FACETS.map((f, i) => [f, i]),
) as Record<VocabSrsFacet, number>;

/** The validity gate inputs for one word's mode set — the STORE computes
 *  these (prefs + the word's own audio) and never a fake mode rides in. */
export interface VocabFacetValidityOpts {
  /** vocab_writing_prefs.enabled — the handwriting opt-in. */
  writingEnabled: boolean;
  /** vocab_writing_prefs.speaking_enabled — the speaking opt-in. */
  speakingEnabled: boolean;
  /** The word's OWN independent audio exists (DD-119 registry) — speaking's
   *  content gate; a stand-in (sentence/dialogue audio) is never enough. */
  speakingAudioAvailable: boolean;
}

/** The word's VALID mode set (inactive or content-less modes are excluded
 *  from coverage and from the queue, honestly). */
export function validVocabSrsFacets(opts: VocabFacetValidityOpts): VocabSrsFacet[] {
  const facets: VocabSrsFacet[] = [...VOCAB_SRS_READING_FACETS];
  if (opts.writingEnabled) facets.push('writing');
  if (opts.speakingEnabled && opts.speakingAudioAvailable) facets.push('speaking');
  return facets;
}

/* ------------------------------------------------- per-mode performance */

/** One mode's real performance bookkeeping — the generic ModePerf on the
 *  word's facet names. */
export type VocabFacetPerf = ModePerf;

/** Normalize an old persisted perf row (pre-word-level rows may lack the new
 *  counters) — never invents a rating, only fills structural defaults. */
export function normalizeFacetPerf(perf: Partial<VocabFacetPerf> | undefined): VocabFacetPerf {
  return normalizeModePerf(perf);
}

/* ------------------------------------------------------------------ the card */

/** One word's logical review item: ONE FSRS card + the per-mode bookkeeping.
 *  The six modes never carry independent schedules. */
export interface VocabSrsCard {
  /** The stable word content id (`voc-watashi`, …) — never order-based. */
  wordId: string;
  /** The station whose completion enrolled this card (traceability). */
  enrolledStation: string | null;
  /** THE word-level FSRS card — the single schedule and the single due date. */
  card: Card;
  /** Per-mode performance (jsonb-persistable). */
  facetStats: Partial<Record<VocabSrsFacet, VocabFacetPerf>>;
  /** First-served instant per mode (ISO strings — observability/analytics). */
  introducedAt: Partial<Record<VocabSrsFacet, string>>;
  /** 'coverage' while any valid mode is not coverage-complete, then
   *  'adaptive'. Denormalized observability — the queue DERIVES the phase
   *  from the mode data so this can never drift into a second truth. */
  phase: 'coverage' | 'adaptive';
  enrolledAt: string;
  updatedAt: string;
  /** Resolved at read time by the store (prefs + the word's own audio) —
   *  never persisted, never guessed by the pure layer. */
  validFacets?: readonly VocabSrsFacet[];
}

/** A mode's coverage is COMPLETE when it has had the mandatory first
 *  encounter AND either (a) a second encounter, or (b) a strong first rating
 *  (Good/Easy). A first Again/Hard earns exactly one mandatory second
 *  encounter — never more. */
export function facetCoverageComplete(perf: VocabFacetPerf | undefined): boolean {
  return modeCoverageComplete(perf);
}

/** A mode is COVERED (its first encounter happened) iff it has been graded at
 *  least once. */
export function facetCovered(card: VocabSrsCard, facet: VocabSrsFacet): boolean {
  return (card.facetStats[facet]?.timesSeen ?? 0) >= 1;
}

/** The card's derived phase over a mode set (defaults to all six — when the
 *  caller does not know the valid set, absent modes are treated as
 *  coverage-pending; the STORE always passes the real valid set). */
export function derivedPhase(
  card: Pick<VocabSrsCard, 'facetStats'>,
  facets: readonly VocabSrsFacet[] = VOCAB_SRS_FACETS,
): 'coverage' | 'adaptive' {
  return derivedModePhase({ modeStats: card.facetStats }, facets);
}

/** Create the word's ONE review item. The FSRS card starts New (due now — the
 *  first coverage turn is served right away); the mode set is carried for the
 *  queue/coverage derivation. */
export function createVocabSrsCard(
  wordId: string,
  station: string | null,
  now: Date,
  validFacets: readonly VocabSrsFacet[] = VOCAB_SRS_READING_FACETS,
): VocabSrsCard {
  const card: VocabSrsCard = {
    wordId,
    enrolledStation: station,
    card: createEmptyCard(now),
    facetStats: {},
    introducedAt: {},
    phase: 'coverage',
    enrolledAt: now.toISOString(),
    updatedAt: now.toISOString(),
    validFacets,
  };
  card.phase = derivedPhase(card, validFacets);
  return card;
}

/**
 * The incremental coverage migration: ensure every VALID mode has a
 * performance row and a first-served instant. It never touches the word's
 * FSRS card, never resets a due date, and is idempotent. A mode that already
 * carries a perf row (covered or pending) is never re-added.
 */
export function ensureCoverageFacets(
  card: VocabSrsCard,
  now: Date,
  validFacets: readonly VocabSrsFacet[],
): { card: VocabSrsCard; added: VocabSrsFacet[] } {
  const { core, added } = ensureCoverageModes(
    {
      card: card.card,
      modeStats: card.facetStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validFacets,
    },
    now,
    validFacets,
  );
  return {
    card: {
      ...card,
      card: core.card,
      facetStats: core.modeStats,
      introducedAt: core.introducedAt,
      phase: core.phase,
      validFacets: core.validModes,
      updatedAt: now.toISOString(),
    },
    added,
  };
}

/* ------------------------------------------------------------------ grading */

/** A graded retrieval — the ONLY write path (the four Anki buttons land here).
 *  The rating advances the WORD's single FSRS card and records the mode's
 *  performance. It never creates a second schedule. */
export interface VocabSrsReviewInput {
  wordId: string;
  facet: VocabSrsFacet;
  rating: FsrsRating;
  /** The word's valid mode set for phase derivation (the store computes
   *  prefs+audio; absent = the card's carried set). */
  validFacets?: readonly VocabSrsFacet[];
}

export interface VocabSrsReviewOutcome {
  wordId: string;
  facet: VocabSrsFacet;
  card: VocabSrsCard;
  dueAfter: string;
  stateAfter: number;
}

/** Apply one graded retrieval: the word's FSRS card advances (FSRS is the
 *  interval engine, untouched by mode selection), the mode's performance
 *  updates with the recency decay, and the phase re-derives. */
export function applyVocabSrsReview(
  card: VocabSrsCard,
  input: VocabSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): VocabSrsReviewOutcome {
  const { core, dueAfter, stateAfter } = applyModeReview(
    {
      card: card.card,
      modeStats: card.facetStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validFacets,
    },
    { mode: input.facet, rating: input.rating, validModes: input.validFacets },
    now,
    profile,
  );
  const next: VocabSrsCard = {
    ...card,
    card: core.card,
    facetStats: core.modeStats,
    introducedAt: core.introducedAt,
    phase: core.phase,
    validFacets: core.validModes,
    updatedAt: now.toISOString(),
  };
  return {
    wordId: input.wordId,
    facet: input.facet,
    card: next,
    dueAfter,
    stateAfter,
  };
}

/** The real-history weakness of one graded mode — the adaptive selection's
 *  core signal. Weak-rating counts, hard streaks and the last rating only —
 *  never a synthetic total. */
export function weaknessOf(card: VocabSrsCard, facet: VocabSrsFacet): number {
  return modeWeakness(
    { card: card.card, modeStats: card.facetStats, introducedAt: card.introducedAt, phase: card.phase },
    facet,
  );
}

/* ------------------------------------------------------- adaptive selection */

/** The selection need of one mode — an INTERNAL priority, never a learner-
 *  facing score. */
export function selectionNeed(card: VocabSrsCard, facet: VocabSrsFacet, now: Date = new Date()): number {
  return modeSelectionNeed(
    { card: card.card, modeStats: card.facetStats, introducedAt: card.introducedAt, phase: card.phase },
    facet,
    now,
  );
}

/** Choose ONE mode for a due adaptive occasion. */
export function selectAdaptiveFacet(
  card: VocabSrsCard,
  validFacets: readonly VocabSrsFacet[],
  now: Date = new Date(),
): VocabSrsFacet | null {
  return selectAdaptiveMode(
    {
      card: card.card,
      modeStats: card.facetStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validFacets,
    },
    validFacets,
    VOCAB_SRS_FACET_INDEX,
    now,
  );
}

/** THE MODE SELECTOR — the single method the scheduler serves NEXT for this
 *  word's current due occasion (observability for the library / UI). Pure,
 *  deterministic, never a promise: a refresh or a re-serve after a skip lands
 *  on the SAME method. */
export function predictNextFacet(card: VocabSrsCard, now: Date = new Date()): VocabSrsFacet | null {
  return predictNextMode(
    {
      card: card.card,
      modeStats: card.facetStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validFacets,
    },
    card.validFacets ?? VOCAB_SRS_FACETS,
    VOCAB_SRS_FACET_INDEX,
    now,
  );
}

/* ------------------------------------------------------------------ queue */

/** The session bands. `steps` = a word-level Learning/Relearning repeat that
 *  is due now; `coverage` = a coverage encounter; `adaptive` = a due word
 *  measured by the Mode Selector. */
export type VocabSrsBand = ModeBand;
export type VocabSrsQueueReason = ModeQueueReason;

export interface VocabSrsQueueEntry {
  wordId: string;
  /** The ONE method this due occasion serves (the Mode Selector's choice at
   *  build time — NOT part of the queue/session identity). */
  facet: VocabSrsFacet;
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** The word's ONE underlying FSRS Card (per-button interval previews). */
  schedule: Card;
  band: VocabSrsBand;
  /** The entry's position in the scheduler's total order — the shared
   *  reconcile/all-queue comparator key. */
  rank: number;
  /** The mode's real-history weakness (0 outside the adaptive band). */
  weakness: number;
  /** Why this turn exists — observability and tests. */
  reason: VocabSrsQueueReason;
  /** CP7: the learning-band entry entered through the learn-ahead window. */
  early?: boolean;
}

/** The scheduler's TOTAL order over queue entries — [band, rank]. Exported so
 *  the pinned-session reconcile and Review All merge the SAME priority. */
export function vocabSrsPriority(e: { band?: VocabSrsBand; rank?: number }): number[] {
  return modeBandPriority(e);
}

/**
 * The word-level due queue — ONE ENTRY PER WORD per due occasion. The FSRS due
 * gate decides whether a word is served (a New word is due immediately);
 * `predictNextFacet` picks the single method for the occasion (the next
 * uncovered mode during coverage, the weakness-ordered mode afterwards). A
 * Learning/Relearning word due now carries the `steps` band — its repeat may
 * repeat the just-failed weak mode (the Relearning exception). There are never
 * two entries for one word in one build, so the same-word spreading of the
 * old multi-turn queues is structurally impossible.
 */
export function buildVocabSrsQueueWithCount(
  cards: readonly VocabSrsCard[],
  now: Date,
  limit: number,
): { entries: VocabSrsQueueEntry[]; dueCount: number } {
  const items = cards
    .filter((c) => (c.validFacets ?? VOCAB_SRS_FACETS).length > 0)
    .map((c) => ({
      id: c.wordId,
      core: {
        card: c.card,
        modeStats: c.facetStats,
        introducedAt: c.introducedAt,
        phase: c.phase,
        validModes: c.validFacets,
      } as const,
    }));
  /* the UNCAPPED due count — every due primary item, never the sliced
   * runner deck: the count and the queue share ONE due-filter pass. */
  const built = buildModeQueue(items, VOCAB_SRS_FACETS, VOCAB_SRS_FACET_INDEX, now);
  const dueCount = built.length;
  const ranked = built.slice(0, Math.max(limit, 0));
  ranked.forEach((e, index) => {
    e.rank = index;
  });
  const entries: VocabSrsQueueEntry[] = ranked.map((e) => ({
    wordId: e.id,
    facet: e.mode,
    dueAt: e.dueAt,
    isFocus: e.isFocus,
    state: e.state,
    schedule: e.schedule,
    band: e.band,
    rank: e.rank,
    weakness: e.weakness,
    reason: e.reason,
    ...(e.early ? { early: true } : {}),
  }));
  // ONE entry per word → the due count IS the due-item count (never inflated
  // by uncovered methods, never capped by the runner's slice).
  return { entries, dueCount };
}

/** Backwards-compatible entries-only view. */
export function buildVocabSrsQueue(cards: readonly VocabSrsCard[], now: Date, limit: number): VocabSrsQueueEntry[] {
  return buildVocabSrsQueueWithCount(cards, now, limit).entries;
}
