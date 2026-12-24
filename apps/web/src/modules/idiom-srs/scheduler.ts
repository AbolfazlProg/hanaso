/**
 * HANASO — IDIOM-SRS SCHEDULER (IDIOM-REVIEW mission 2026-12-19: the adaptive
 * idiom review — «یک اصطلاح، یک Review Item، دو وجه، یک FSRS»).
 *
 * THE ARCHITECTURAL LAW (the same generic law as vocab/kana/kanji/grammar —
 * modules/review/mode-engine.ts): ONE idiom has ONE primary review item, ONE
 * Review Item ID, ONE FSRS schedule, ONE next review date and ONE queue
 * position. The TWO FACES are assessment modes OF that one card — never
 * independent cards, never independent schedules, never a queue of their own:
 *
 *   A. ja-meaning  — Japanese → Meaning: the front shows the expression with
 *                    its reading; the learner recalls the figurative meaning.
 *   B. meaning-ja  — Meaning → Japanese: the front shows ONLY a Persian cue;
 *                    the learner produces the Japanese expression from memory
 *                    (the expression/reading never appear on this front).
 *
 * layer 1 — FSRS (`applyIdiomSrsReview` → the generic applyModeReview): the
 *   four Anki buttons advance the idiom's SINGLE schedule exactly once. Again
 *   moves the card into Relearning — never a new card.
 * layer 2 — Coverage + Adaptive Mode Selection (`predictNextIdiomMode` → the
 *   generic predictNextMode): the first cycle experiences both faces in the
 *   canonical order (A then B); afterwards the face with the real weakness
 *   history is selected more often (Again ↑ strongly, Hard ↑ less, Good ↓ a
 *   little, Easy ↓ more) — so a learner who knows the meaning but struggles to
 *   produce the expression gets face B more often, and vice versa.
 *
 * THE QUEUE LAW: ONE entry per idiom per due occasion; one display, ONE active
 * face. The face is the Mode Selector's transient choice — a skip, a flip or a
 * refresh re-serves the SAME face (the selector is a pure function of the card
 * state).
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
  modeSelectionNeed,
  modeWeakness,
  normalizeModePerf,
  predictNextMode,
  selectAdaptiveMode,
  type ModeBand,
  type ModePerf,
  type ModeQueueReason,
} from '@/modules/review/mode-engine';

/* ------------------------------------------------------------------ faces */

/** The idiom's TWO review faces — in the canonical coverage order
 *  (A. Japanese → Meaning → B. Meaning → Japanese).
 *  Do not reorder: the array order IS the coverage rotation order. */
export const IDIOM_SRS_MODES = ['ja-meaning', 'meaning-ja'] as const;

export type IdiomSrsMode = (typeof IDIOM_SRS_MODES)[number];

export const IDIOM_SRS_MODE_LABELS_FA: Record<IdiomSrsMode, string> = {
  'ja-meaning': 'یادآوری معنی — عبارت ژاپنی → مفهوم',
  'meaning-ja': 'بازیابی فعال — مفهوم فارسی → عبارت ژاپنی',
};

/** Persian task instruction on the front (the front's ONLY guidance). */
export const IDIOM_SRS_MODE_TASK_FA: Record<IdiomSrsMode, string> = {
  'ja-meaning': 'عبارت ژاپنی و خوانشش را ببین و مفهوم واقعی اصطلاح را از حافظه بگو.',
  'meaning-ja': 'مفهوم فارسی را بخوان و خودِ اصطلاح ژاپنی را از حافظه بیاور.',
};

export function isIdiomSrsMode(value: string): value is IdiomSrsMode {
  return (IDIOM_SRS_MODES as readonly string[]).includes(value);
}

export const IDIOM_SRS_MODE_INDEX: Record<IdiomSrsMode, number> = Object.fromEntries(
  IDIOM_SRS_MODES.map((m, i) => [m, i]),
) as Record<IdiomSrsMode, number>;

/* ------------------------------------------------- per-face performance */

export type IdiomModePerf = ModePerf;

export function normalizeIdiomModePerf(perf: Partial<IdiomModePerf> | undefined): IdiomModePerf {
  return normalizeModePerf(perf);
}

/* ------------------------------------------------------------------ the card */

/** One idiom's logical review item: ONE FSRS card + the per-face
 *  bookkeeping (the faces' performance history is SUB-INFORMATION of this
 *  item — no face ever carries an independent schedule). */
export interface IdiomSrsCard {
  /** The idiom's stable content id (`idi-...`). */
  idiomId: string;
  /** The station whose completion created this card (traceability). */
  enrolledStation: string | null;
  /** THE single FSRS card — the one schedule and the one due date. */
  card: Card;
  /** Per-face performance (jsonb-persistable). */
  modeStats: Partial<Record<IdiomSrsMode, IdiomModePerf>>;
  /** First-served instant per face (ISO strings). */
  introducedAt: Partial<Record<IdiomSrsMode, string>>;
  /** 'coverage' while any valid face is not coverage-complete, then 'adaptive'. */
  phase: 'coverage' | 'adaptive';
  enrolledAt: string;
  updatedAt: string;
  /** Resolved at read time by the store from the CONTENT registry (a face is
   *  valid only when its content exists) — never persisted. */
  validModes?: readonly IdiomSrsMode[];
}

export function derivedIdiomPhase(
  card: Pick<IdiomSrsCard, 'modeStats'>,
  modes: readonly IdiomSrsMode[] = IDIOM_SRS_MODES,
): 'coverage' | 'adaptive' {
  return derivedModePhase({ modeStats: card.modeStats }, modes);
}

/** Resolve the idiom's VALID face set from the authored dossier shape.
 *  Pure over the content — the store resolves it at read time. The Japanese →
 *  Meaning face needs the expression + meaning; the Meaning → Japanese face
 *  needs its authored Persian production cue. */
export function validIdiomModesForContent(content: {
  expressionJa?: string;
  meaningFa?: string;
  review?: { meaningToJa?: { promptFa?: string } } | null;
}): IdiomSrsMode[] {
  const modes: IdiomSrsMode[] = [];
  if (content.expressionJa && content.meaningFa) modes.push('ja-meaning');
  if (content.review?.meaningToJa?.promptFa && content.review.meaningToJa.promptFa.trim().length > 0) {
    modes.push('meaning-ja');
  }
  return modes;
}

/** Create the idiom's ONE review item. The FSRS card starts New (due now —
 *  the first coverage turn happens right away). */
export function createIdiomSrsCard(
  idiomId: string,
  station: string | null,
  now: Date,
  validModes: readonly IdiomSrsMode[] = ['ja-meaning', 'meaning-ja'],
): IdiomSrsCard {
  const card: IdiomSrsCard = {
    idiomId,
    enrolledStation: station,
    card: createEmptyCard(now),
    modeStats: {},
    introducedAt: {},
    phase: 'coverage',
    enrolledAt: now.toISOString(),
    updatedAt: now.toISOString(),
    validModes,
  };
  card.phase = derivedIdiomPhase(card, validModes);
  return card;
}

/** The incremental coverage migration (idempotent; never touches the FSRS
 *  card, never resets a due date). */
export function ensureCoverageIdiomModes(
  card: IdiomSrsCard,
  now: Date,
  validModes: readonly IdiomSrsMode[],
): { card: IdiomSrsCard; added: IdiomSrsMode[] } {
  const { core, added } = ensureCoverageModes(
    {
      card: card.card,
      modeStats: card.modeStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validModes,
    },
    now,
    validModes,
  );
  return {
    card: {
      ...card,
      card: core.card,
      modeStats: core.modeStats,
      introducedAt: core.introducedAt,
      phase: core.phase,
      validModes: core.validModes,
      updatedAt: now.toISOString(),
    },
    added,
  };
}

/* ------------------------------------------------------------------ grading */

export interface IdiomSrsReviewInput {
  idiomId: string;
  mode: IdiomSrsMode;
  rating: FsrsRating;
  validModes?: readonly IdiomSrsMode[];
}

export interface IdiomSrsReviewOutcome {
  idiomId: string;
  mode: IdiomSrsMode;
  card: IdiomSrsCard;
  dueAfter: string;
  stateAfter: number;
}

/** Apply ONE graded retrieval: the idiom's single FSRS card advances exactly
 *  once, the SERVED face's performance row updates, the phase re-derives.
 *  Again moves the card into Relearning — never a second card. */
export function applyIdiomSrsReview(
  card: IdiomSrsCard,
  input: IdiomSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): IdiomSrsReviewOutcome {
  const { core, dueAfter, stateAfter } = applyModeReview(
    {
      card: card.card,
      modeStats: card.modeStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validModes,
    },
    { mode: input.mode, rating: input.rating, validModes: input.validModes },
    now,
    profile,
  );
  const next: IdiomSrsCard = {
    ...card,
    card: core.card,
    modeStats: core.modeStats,
    introducedAt: core.introducedAt,
    phase: core.phase,
    validModes: core.validModes,
    updatedAt: now.toISOString(),
  };
  return { idiomId: input.idiomId, mode: input.mode, card: next, dueAfter, stateAfter };
}

export function weaknessOfIdiom(card: IdiomSrsCard, mode: IdiomSrsMode): number {
  return modeWeakness(
    { card: card.card, modeStats: card.modeStats, introducedAt: card.introducedAt, phase: card.phase },
    mode,
  );
}

export function idiomSelectionNeed(card: IdiomSrsCard, mode: IdiomSrsMode, now: Date = new Date()): number {
  return modeSelectionNeed(
    { card: card.card, modeStats: card.modeStats, introducedAt: card.introducedAt, phase: card.phase },
    mode,
    now,
  );
}

export function selectAdaptiveIdiomMode(
  card: IdiomSrsCard,
  validModes: readonly IdiomSrsMode[],
  now: Date = new Date(),
): IdiomSrsMode | null {
  return selectAdaptiveMode(
    {
      card: card.card,
      modeStats: card.modeStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validModes,
    },
    validModes,
    IDIOM_SRS_MODE_INDEX,
    now,
  );
}

/** THE FACE SELECTOR — the single face served next for this idiom's due
 *  occasion. Pure, deterministic: a refresh, a flip or a re-serve after a
 *  skip lands on the SAME face (a skip never advances the selection). */
export function predictNextIdiomMode(
  card: IdiomSrsCard,
  now: Date = new Date(),
  validModes?: readonly IdiomSrsMode[],
): IdiomSrsMode | null {
  return predictNextMode(
    {
      card: card.card,
      modeStats: card.modeStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validModes,
    },
    validModes ?? card.validModes ?? IDIOM_SRS_MODES,
    IDIOM_SRS_MODE_INDEX,
    now,
  );
}

/* ------------------------------------------------------------------ queue */

export type IdiomSrsBand = ModeBand;
export type IdiomSrsQueueReason = ModeQueueReason;

export interface IdiomSrsQueueEntry {
  idiomId: string;
  /** The ONE face this due occasion serves (NOT part of the identity). */
  mode: IdiomSrsMode;
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** The idiom's ONE underlying FSRS Card. */
  schedule?: {
    state: number;
    stability: number;
    difficulty: number;
    due: Date;
    last_review?: Date | null;
    reps: number;
    lapses: number;
  };
  band: IdiomSrsBand;
  rank: number;
  weakness: number;
  reason: IdiomSrsQueueReason;
  /** CP7: the learning-band entry entered through the learn-ahead window. */
  early?: boolean;
}

export function idiomSrsPriority(e: { band?: IdiomSrsBand; rank?: number }): number[] {
  return modeBandPriority(e);
}

/** The idiom-level due queue — ONE ENTRY PER IDIOM per due occasion. */
export function buildIdiomSrsQueueWithCount(
  cards: readonly IdiomSrsCard[],
  now: Date,
  limit: number,
): { entries: IdiomSrsQueueEntry[]; dueCount: number } {
  const items = cards
    .filter((c) => (c.validModes ?? IDIOM_SRS_MODES).length > 0)
    .map((c) => ({
      id: c.idiomId,
      core: {
        card: c.card,
        modeStats: c.modeStats,
        introducedAt: c.introducedAt,
        phase: c.phase,
        validModes: c.validModes ?? IDIOM_SRS_MODES,
      } as const,
    }));
  /* the UNCAPPED due count — every due primary item, never the sliced
   * runner deck: the count and the queue share ONE due-filter pass. */
  const built = buildModeQueue(items, IDIOM_SRS_MODES, IDIOM_SRS_MODE_INDEX, now);
  const dueCount = built.length;
  const ranked = built.slice(0, Math.max(limit, 0));
  ranked.forEach((e, index) => {
    e.rank = index;
  });
  const entries: IdiomSrsQueueEntry[] = ranked.map((e) => ({
    idiomId: e.id,
    mode: e.mode,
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
  return { entries, dueCount };
}

export function buildIdiomSrsQueue(cards: readonly IdiomSrsCard[], now: Date, limit = 20): IdiomSrsQueueEntry[] {
  return buildIdiomSrsQueueWithCount(cards, now, limit).entries;
}
