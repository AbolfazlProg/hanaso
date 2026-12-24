/**
 * HANASO — KANA-SRS WORD-LEVEL SRS (owner missions 2026-12-11 «ادغام سیستم
 * جدید Review» + 2026-12-14 «اصلاح معماری اصلی Review و یکپارچه‌سازی Mode
 * Selector با چرخهٔ FSRS»).
 *
 * THE ARCHITECTURAL LAW (shared with every content-type adapter):
 *   ONE kana character = ONE Review Item = ONE FSRS Card = ONE primary due date.
 *
 * The four review methods (recognition / listening / writing / speaking) are
 * NOT independent cards and do NOT own FSRS schedules. They are the
 * ASSESSMENT MODES of that one card. FSRS decides WHEN the kana is reviewed;
 * the Mode Selector decides WHICH method measures it on that occasion.
 *
 *   layer 1 — FSRS: the four Anki buttons advance the kana's single schedule.
 *             Again moves the card into Relearning — never a second card.
 *   layer 2 — Coverage + Adaptive Mode Selection: the first cycle experiences
 *             every mode in the canonical order; afterwards the mode with the
 *             real weakness history is selected more often.
 *
 * THE QUEUE LAW (2026-12-14): the queue carries exactly ONE entry per kana
 * per due occasion — one display, ONE active method. Coverage turns respect
 * the FSRS due gate (a New kana is due immediately, so its first turn happens
 * right away; each rated turn then waits for the kana's own schedule). The
 * user is never forced through all four methods back-to-back.
 *
 * This file is the KANA ADAPTER over the generic law in
 * `modules/review/mode-engine.ts` — it contributes the kana's mode list, its
 * labels and its validity gate. A new content type adds exactly such an
 * adapter + a renderer; it never adds a scheduler, an FSRS queue or a
 * session engine.
 */
import { createEmptyCard, type Card } from '@/modules/fsrs';
import type { FsrsRating } from '@/modules/fsrs/integration';
import type { FsrsProfile } from './engine';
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

/* ------------------------------------------------------------------ modes */

/** The FOUR review modes of one kana — IN THE COVERAGE ORDER the mission
 *  defines. The array order IS the canonical order; do not reorder. */
export const KANA_SRS_DIMENSIONS = ['recognition', 'listening', 'writing', 'speaking'] as const;

export type KanaSrsDimension = (typeof KANA_SRS_DIMENSIONS)[number];

export const KANA_SRS_DIMENSION_LABELS_FA: Record<KanaSrsDimension, string> = {
  recognition: 'تشخیص — شکل → صدا',
  listening: 'شنیداری — صدا → شکل',
  writing: 'نوشتن — صدای مورا → شکل صحیح با ترتیب ضربه‌ها',
  speaking: 'گفتاری — تلفظ و خودارزیابی',
};

/** Persian task instruction on the front (the front's ONLY guidance). */
export const KANA_SRS_DIMENSION_TASK_FA: Record<KanaSrsDimension, string> = {
  recognition: 'این نویسه را ببین و صدایش را به یاد بیاور.',
  listening: 'صدا را گوش کن و نویسه‌اش را به یاد بیاور.',
  writing: 'صدای این مورا را بخوان و نویسه را با ترتیب درست ضربه‌ها بنویس.',
  speaking: 'این نویسه را بلند تلفظ کن، ضبط و خودت قضاوت کن.',
};

export function isKanaSrsDimension(value: string): value is KanaSrsDimension {
  return (KANA_SRS_DIMENSIONS as readonly string[]).includes(value);
}

/** The canonical mode position (the Coverage order index). */
export const KANA_SRS_DIMENSION_INDEX: Record<KanaSrsDimension, number> = Object.fromEntries(
  KANA_SRS_DIMENSIONS.map((d, i) => [d, i]),
) as Record<KanaSrsDimension, number>;

/* ------------------------------------------------- per-mode performance */

/** One mode's real performance bookkeeping — the generic ModePerf on the
 *  kana's dimension names. */
export type KanaDimensionPerf = ModePerf;

/** Normalize an old persisted perf row — never invents a rating. */
export function normalizeDimensionPerf(perf: Partial<KanaDimensionPerf> | undefined): KanaDimensionPerf {
  return normalizeModePerf(perf);
}

/* ------------------------------------------------------------------ the card */

/** One kana's logical review item: ONE FSRS card + the per-mode bookkeeping.
 *  The four modes never carry independent schedules. */
export interface KanaSrsCard {
  /** The kana registry id (`hira-a`, `kata-ka`, …) — the stable content id. */
  kanaId: string;
  /** The station whose completion created this card (traceability). */
  enrolledStation: string | null;
  /** THE word-level FSRS card — the single schedule and the single due date. */
  card: Card;
  /** Per-mode performance (jsonb-persistable). */
  dimensionStats: Partial<Record<KanaSrsDimension, KanaDimensionPerf>>;
  /** First-served instant per mode (ISO strings — observability/analytics). */
  introducedAt: Partial<Record<KanaSrsDimension, string>>;
  /** 'coverage' while any valid mode is not coverage-complete, then
   *  'adaptive'. Denormalized observability — the queue DERIVES the phase. */
  phase: 'coverage' | 'adaptive';
  enrolledAt: string;
  updatedAt: string;
  /** Resolved at read time by the store — never persisted. All four kana
   *  modes are content-valid; a future mode gate can narrow this. */
  validDimensions?: readonly KanaSrsDimension[];
}

/** A mode's coverage is COMPLETE when it has had the mandatory first
 *  encounter AND either (a) a second encounter, or (b) a strong first rating
 *  (Good/Easy). A first Again/Hard earns exactly one mandatory second
 *  encounter — never more. */
export function dimensionCoverageComplete(perf: KanaDimensionPerf | undefined): boolean {
  return modeCoverageComplete(perf);
}

/** A mode is COVERED (its first encounter happened) iff graded at least once. */
export function dimensionCovered(card: KanaSrsCard, dimension: KanaSrsDimension): boolean {
  return (card.dimensionStats[dimension]?.timesSeen ?? 0) >= 1;
}

/** The card's derived phase over a mode set. */
export function derivedPhase(
  card: Pick<KanaSrsCard, 'dimensionStats'>,
  dimensions: readonly KanaSrsDimension[] = KANA_SRS_DIMENSIONS,
): 'coverage' | 'adaptive' {
  return derivedModePhase({ modeStats: card.dimensionStats }, dimensions);
}

/** Create the kana's ONE review item. The FSRS card starts New (due now — the
 *  first coverage turn is served right away). */
export function createKanaSrsCard(
  kanaId: string,
  station: string | null,
  now: Date,
  validDimensions: readonly KanaSrsDimension[] = KANA_SRS_DIMENSIONS,
): KanaSrsCard {
  const card: KanaSrsCard = {
    kanaId,
    enrolledStation: station,
    card: createEmptyCard(now),
    dimensionStats: {},
    introducedAt: {},
    phase: 'coverage',
    enrolledAt: now.toISOString(),
    updatedAt: now.toISOString(),
    validDimensions,
  };
  card.phase = derivedPhase(card, validDimensions);
  return card;
}

/** The incremental coverage migration: ensure every VALID mode has a
 *  performance row and a first-served instant. It never touches the kana's
 *  FSRS card, never resets a due date, and is idempotent. */
export function ensureCoverageDimensions(
  card: KanaSrsCard,
  now: Date,
  validDimensions: readonly KanaSrsDimension[],
): { card: KanaSrsCard; added: KanaSrsDimension[] } {
  const { core, added } = ensureCoverageModes(
    {
      card: card.card,
      modeStats: card.dimensionStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validDimensions,
    },
    now,
    validDimensions,
  );
  return {
    card: {
      ...card,
      card: core.card,
      dimensionStats: core.modeStats,
      introducedAt: core.introducedAt,
      phase: core.phase,
      validDimensions: core.validModes,
      updatedAt: now.toISOString(),
    },
    added,
  };
}

/* ------------------------------------------------------------------ grading */

export interface KanaSrsReviewInput {
  kanaId: string;
  dimension: KanaSrsDimension;
  rating: FsrsRating;
  validDimensions?: readonly KanaSrsDimension[];
}

export interface KanaSrsReviewOutcome {
  kanaId: string;
  dimension: KanaSrsDimension;
  card: KanaSrsCard;
  dueAfter: string;
  stateAfter: number;
}

/** Apply one graded retrieval: the kana's FSRS card advances (FSRS is the
 *  interval engine, untouched by mode selection), the mode's performance
 *  updates with the recency decay, and the phase re-derives. Again moves the
 *  card into Relearning — never a second card. */
export function applyKanaSrsReview(
  card: KanaSrsCard,
  input: KanaSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): KanaSrsReviewOutcome {
  const { core, dueAfter, stateAfter } = applyModeReview(
    {
      card: card.card,
      modeStats: card.dimensionStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validDimensions,
    },
    { mode: input.dimension, rating: input.rating, validModes: input.validDimensions },
    now,
    profile,
  );
  const next: KanaSrsCard = {
    ...card,
    card: core.card,
    dimensionStats: core.modeStats,
    introducedAt: core.introducedAt,
    phase: core.phase,
    validDimensions: core.validModes,
    updatedAt: now.toISOString(),
  };
  return { kanaId: input.kanaId, dimension: input.dimension, card: next, dueAfter, stateAfter };
}

/** The real-history weakness of one graded mode — the adaptive selection's
 *  core signal. */
export function weaknessOf(card: KanaSrsCard, dimension: KanaSrsDimension): number {
  return modeWeakness(
    {
      card: card.card,
      modeStats: card.dimensionStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
    },
    dimension,
  );
}

/* ------------------------------------------------------- adaptive selection */

/** The selection need of one mode — an INTERNAL priority, never a
 *  learner-facing score. */
export function selectionNeed(card: KanaSrsCard, dimension: KanaSrsDimension, now: Date = new Date()): number {
  return modeSelectionNeed(
    {
      card: card.card,
      modeStats: card.dimensionStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
    },
    dimension,
    now,
  );
}

/** Choose ONE mode for a due adaptive occasion. */
export function selectAdaptiveDimension(
  card: KanaSrsCard,
  validDimensions: readonly KanaSrsDimension[],
  now: Date = new Date(),
): KanaSrsDimension | null {
  return selectAdaptiveMode(
    {
      card: card.card,
      modeStats: card.dimensionStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validDimensions,
    },
    validDimensions,
    KANA_SRS_DIMENSION_INDEX,
    now,
  );
}

/** THE MODE SELECTOR — the single method the scheduler serves NEXT for this
 *  kana's current due occasion (observability for the library / UI). Pure,
 *  deterministic: a refresh or a re-serve after a skip lands on the SAME
 *  method. */
export function predictNextDimension(card: KanaSrsCard, now: Date = new Date()): KanaSrsDimension | null {
  return predictNextMode(
    {
      card: card.card,
      modeStats: card.dimensionStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validDimensions,
    },
    card.validDimensions ?? KANA_SRS_DIMENSIONS,
    KANA_SRS_DIMENSION_INDEX,
    now,
  );
}

/* ------------------------------------------------------------------ queue */

export type KanaSrsBand = ModeBand;
export type KanaSrsQueueReason = ModeQueueReason;

export interface KanaSrsQueueEntry {
  kanaId: string;
  /** The ONE method this due occasion serves (the Mode Selector's choice at
   *  build time — NOT part of the queue/session identity). */
  dimension: KanaSrsDimension;
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** The kana's ONE underlying FSRS Card (per-button interval previews). */
  schedule?: {
    state: number;
    stability: number;
    difficulty: number;
    due: Date;
    last_review?: Date | null;
    reps: number;
    lapses: number;
  };
  band: KanaSrsBand;
  /** The entry's position in the scheduler's total order — the shared
   *  reconcile/all-queue comparator key. */
  rank: number;
  /** The mode's real-history weakness (0 outside the adaptive band). */
  weakness: number;
  /** Why this turn exists — observability and tests. */
  reason: KanaSrsQueueReason;
  /** CP7: the learning-band entry entered through the learn-ahead window. */
  early?: boolean;
}

/** The scheduler's TOTAL order over queue entries — [band, rank]. Exported so
 *  the pinned-session reconcile and Review All merge the SAME priority. */
export function kanaSrsPriority(e: { band?: KanaSrsBand; rank?: number }): number[] {
  return modeBandPriority(e);
}

/**
 * The kana-level due queue — ONE ENTRY PER KANA per due occasion. The FSRS due
 * gate decides whether a kana is served (a New kana is due immediately);
 * `predictNextDimension` picks the single method for the occasion (the next
 * uncovered mode during coverage, the weakness-ordered mode afterwards). A
 * Learning/Relearning kana due now carries the `steps` band — its repeat may
 * repeat the just-failed weak mode (the Relearning exception). There are
 * never two entries for one kana in one build.
 */
export function buildKanaSrsQueueWithCount(
  cards: readonly KanaSrsCard[],
  now: Date,
  limit: number,
): { entries: KanaSrsQueueEntry[]; dueCount: number } {
  const items = cards
    .filter((c) => (c.validDimensions ?? KANA_SRS_DIMENSIONS).length > 0)
    .map((c) => ({
      id: c.kanaId,
      core: {
        card: c.card,
        modeStats: c.dimensionStats,
        introducedAt: c.introducedAt,
        phase: c.phase,
        validModes: c.validDimensions,
      } as const,
    }));
  /* the UNCAPPED due count — every due primary item, never the sliced
   * runner deck: the count and the queue share ONE due-filter pass. */
  const built = buildModeQueue(items, KANA_SRS_DIMENSIONS, KANA_SRS_DIMENSION_INDEX, now);
  const dueCount = built.length;
  const ranked = built.slice(0, Math.max(limit, 0));
  ranked.forEach((e, index) => {
    e.rank = index;
  });
  const entries: KanaSrsQueueEntry[] = ranked.map((e) => ({
    kanaId: e.id,
    dimension: e.mode,
    dueAt: e.dueAt,
    isFocus: e.isFocus,
    state: e.state,
    schedule: {
      state: e.schedule.state,
      stability: e.schedule.stability,
      difficulty: e.schedule.difficulty,
      due: e.schedule.due,
      ...(e.schedule.last_review ? { last_review: e.schedule.last_review } : {}),
      reps: e.schedule.reps,
      lapses: e.schedule.lapses,
    },
    band: e.band,
    rank: e.rank,
    weakness: e.weakness,
    reason: e.reason,
    ...(e.early ? { early: true } : {}),
  }));
  // ONE entry per kana → the due count IS the due-item count (never inflated
  // by uncovered methods, never capped by the runner's slice).
  return { entries, dueCount };
}

export function buildKanaSrsQueue(cards: readonly KanaSrsCard[], now: Date, limit = 20): KanaSrsQueueEntry[] {
  return buildKanaSrsQueueWithCount(cards, now, limit).entries;
}

export type { Card };
