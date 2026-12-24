/**
 * HANASO — GRAMMAR-SRS (GRAMMAR-REVIEW mission 2026-12-16: the adaptive
 * grammar review — one grammar = ONE review item = ONE FSRS card, three
 * assessment faces).
 *
 * THE ARCHITECTURAL LAW (the same generic law as vocab/kana/kanji —
 * modules/review/mode-engine.ts): ONE grammar cluster has ONE primary review
 * item, ONE Review Item ID, ONE FSRS schedule, ONE next review date and ONE
 * queue position. The three FACES are assessment modes OF that one card —
 * never independent cards, never independent schedules, never a queue of
 * their own:
 *
 *   A. recall       — Grammar Recall: the concept/usage cue on the front; the
 *                     PATTERN is the answer (never shown on the front).
 *   B. translation  — Sentence Translation: a Persian sentence on the front;
 *                     the Japanese sentence (with valid alternatives) is
 *                     produced from memory.
 *   C. fill-blank   — Fill in the Blank: a Japanese sentence with ONE
 *                     PRESET key element deleted; the learner retrieves that
 *                     element (the deleted element is authored in the
 *                     content, never randomly chosen).
 *
 * The faces are valid ONLY when their content exists (resolved at read time
 * by the store from the content registry — never persisted, never guessed):
 * a grammar without a translation exercise never serves face B.
 *
 * layer 1 — FSRS (`applyGrammarSrsReview` → the generic applyModeReview): the
 *   four Anki buttons advance the grammar's SINGLE schedule exactly once.
 *   Again moves the card into Relearning — never a new card.
 * layer 2 — Coverage + Adaptive Mode Selection (`predictNextGrammarMode` →
 *   the generic predictNextMode): the first cycle experiences every valid
 *   face in the canonical order (the balanced rotation — during coverage the
 *   selection is order-driven, never performance-biased; only a REAL graded
 *   retrieval advances it, a skip never does); afterwards the face with the
 *   real weakness history is selected more often (Again ↑ strongly, Hard ↑
 *   less, Good ↓ a little, Easy ↓ more) — progressive, with a starvation
 *   guard so all three faces keep their long-term practice share.
 *
 * THE QUEUE LAW: ONE entry per grammar per due occasion; one display, ONE
 * active face. The face is the Mode Selector's transient choice — a skip,
 * a flip or a refresh re-serves the SAME face (the selector is a pure
 * function of the card state).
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

/* ------------------------------------------------------------------ faces */

/** The grammar's three review faces — in the canonical coverage order
 *  (A. Grammar Recall → B. Sentence Translation → C. Fill in the Blank).
 *  Do not reorder: the array order IS the coverage rotation order. */
export const GRAMMAR_SRS_MODES = ['recall', 'translation', 'fill-blank'] as const;

export type GrammarSrsMode = (typeof GRAMMAR_SRS_MODES)[number];

export const GRAMMAR_SRS_MODE_LABELS_FA: Record<GrammarSrsMode, string> = {
  recall: 'یادآوری الگو — مفهوم/کارکرد → الگوی گرامری',
  translation: 'ترجمهٔ جمله — جملهٔ فارسی → جملهٔ ژاپنی',
  'fill-blank': 'جای خالی — عنصر کلیدی حذف‌شده را بیاور',
};

/** Persian task instruction on the front (the front's ONLY guidance). */
export const GRAMMAR_SRS_MODE_TASK_FA: Record<GrammarSrsMode, string> = {
  recall: 'کارکرد و موقعیت کاربرد الگو را بخوان و خودِ الگوی ژاپنی را از حافظه بیاور.',
  translation: 'جملهٔ فارسی را با همین الگوی گرامری به ژاپنی (مودبانه) بساز.',
  'fill-blank': 'جملهٔ ژاپنی را بخوان و عنصر کلیدی حذف‌شده (جای خالی) را از حافظه بیاور.',
};

export function isGrammarSrsMode(value: string): value is GrammarSrsMode {
  return (GRAMMAR_SRS_MODES as readonly string[]).includes(value);
}

export const GRAMMAR_SRS_MODE_INDEX: Record<GrammarSrsMode, number> = Object.fromEntries(
  GRAMMAR_SRS_MODES.map((m, i) => [m, i]),
) as Record<GrammarSrsMode, number>;

/* ------------------------------------------------- per-face performance */

export type GrammarModePerf = ModePerf;

export function normalizeGrammarModePerf(perf: Partial<GrammarModePerf> | undefined): GrammarModePerf {
  return normalizeModePerf(perf);
}

/* ------------------------------------------------------------------ the card */

/** One grammar's logical review item: ONE FSRS card + the per-face
 *  bookkeeping (the faces' performance history is SUB-INFORMATION of this
 *  item — no face ever carries an independent schedule). */
export interface GrammarSrsCard {
  /** The grammar cluster's stable content id (`gr-desu-identity`, …). */
  grammarId: string;
  /** The station whose completion created this card (traceability). */
  enrolledStation: string | null;
  /** THE single FSRS card — the one schedule and the one due date. */
  card: Card;
  /** Per-face performance (jsonb-persistable). */
  modeStats: Partial<Record<GrammarSrsMode, GrammarModePerf>>;
  /** First-served instant per face (ISO strings). */
  introducedAt: Partial<Record<GrammarSrsMode, string>>;
  /** 'coverage' while any valid face is not coverage-complete, then 'adaptive'. */
  phase: 'coverage' | 'adaptive';
  enrolledAt: string;
  updatedAt: string;
  /** Resolved at read time by the store from the CONTENT registry (a face is
   *  valid only when its exercise content exists) — never persisted. */
  validModes?: readonly GrammarSrsMode[];
}

export function grammarModeCoverageComplete(perf: GrammarModePerf | undefined): boolean {
  return modeCoverageComplete(perf);
}

export function derivedGrammarPhase(
  card: Pick<GrammarSrsCard, 'modeStats'>,
  modes: readonly GrammarSrsMode[] = GRAMMAR_SRS_MODES,
): 'coverage' | 'adaptive' {
  return derivedModePhase({ modeStats: card.modeStats }, modes);
}

/** Resolve the grammar's VALID face set from the authored dossier shape.
 *  Pure over the content — the store resolves it at read time. */
export function validGrammarModesForContent(content: {
  recall?: unknown;
  translation?: unknown;
  fillBlank?: unknown;
}): GrammarSrsMode[] {
  const modes: GrammarSrsMode[] = [];
  if (content.recall) modes.push('recall');
  if (Array.isArray(content.translation) && content.translation.length > 0) modes.push('translation');
  if (Array.isArray(content.fillBlank) && content.fillBlank.length > 0) modes.push('fill-blank');
  return modes;
}

/** Create the grammar's ONE review item. The FSRS card starts New (due now —
 *  the first coverage turn happens right away). */
export function createGrammarSrsCard(
  grammarId: string,
  station: string | null,
  now: Date,
  validModes: readonly GrammarSrsMode[] = ['recall', 'translation', 'fill-blank'],
): GrammarSrsCard {
  const card: GrammarSrsCard = {
    grammarId,
    enrolledStation: station,
    card: createEmptyCard(now),
    modeStats: {},
    introducedAt: {},
    phase: 'coverage',
    enrolledAt: now.toISOString(),
    updatedAt: now.toISOString(),
    validModes,
  };
  card.phase = derivedGrammarPhase(card, validModes);
  return card;
}

/** The incremental coverage migration (idempotent; never touches the FSRS
 *  card, never resets a due date). */
export function ensureCoverageGrammarModes(
  card: GrammarSrsCard,
  now: Date,
  validModes: readonly GrammarSrsMode[],
): { card: GrammarSrsCard; added: GrammarSrsMode[] } {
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

export interface GrammarSrsReviewInput {
  grammarId: string;
  mode: GrammarSrsMode;
  rating: FsrsRating;
  validModes?: readonly GrammarSrsMode[];
}

export interface GrammarSrsReviewOutcome {
  grammarId: string;
  mode: GrammarSrsMode;
  card: GrammarSrsCard;
  dueAfter: string;
  stateAfter: number;
}

/** Apply ONE graded retrieval: the grammar's single FSRS card advances
 *  exactly once, the SERVED face's performance row updates, the phase
 *  re-derives. Again moves the card into Relearning — never a second card. */
export function applyGrammarSrsReview(
  card: GrammarSrsCard,
  input: GrammarSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): GrammarSrsReviewOutcome {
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
  const next: GrammarSrsCard = {
    ...card,
    card: core.card,
    modeStats: core.modeStats,
    introducedAt: core.introducedAt,
    phase: core.phase,
    validModes: core.validModes,
    updatedAt: now.toISOString(),
  };
  return { grammarId: input.grammarId, mode: input.mode, card: next, dueAfter, stateAfter };
}

export function weaknessOfGrammar(card: GrammarSrsCard, mode: GrammarSrsMode): number {
  return modeWeakness(
    { card: card.card, modeStats: card.modeStats, introducedAt: card.introducedAt, phase: card.phase },
    mode,
  );
}

export function grammarSelectionNeed(card: GrammarSrsCard, mode: GrammarSrsMode, now: Date = new Date()): number {
  return modeSelectionNeed(
    { card: card.card, modeStats: card.modeStats, introducedAt: card.introducedAt, phase: card.phase },
    mode,
    now,
  );
}

export function selectAdaptiveGrammarMode(
  card: GrammarSrsCard,
  validModes: readonly GrammarSrsMode[],
  now: Date = new Date(),
): GrammarSrsMode | null {
  return selectAdaptiveMode(
    {
      card: card.card,
      modeStats: card.modeStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validModes,
    },
    validModes,
    GRAMMAR_SRS_MODE_INDEX,
    now,
  );
}

/** THE FACE SELECTOR — the single face served next for this grammar's due
 *  occasion. Pure, deterministic: a refresh, a flip or a re-serve after a
 *  skip lands on the SAME face (a skip never advances the selection). */
export function predictNextGrammarMode(
  card: GrammarSrsCard,
  now: Date = new Date(),
  validModes?: readonly GrammarSrsMode[],
): GrammarSrsMode | null {
  return predictNextMode(
    {
      card: card.card,
      modeStats: card.modeStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validModes,
    },
    validModes ?? card.validModes ?? GRAMMAR_SRS_MODES,
    GRAMMAR_SRS_MODE_INDEX,
    now,
  );
}

/* ------------------------------------------------------------------ queue */

export type GrammarSrsBand = ModeBand;
export type GrammarSrsQueueReason = ModeQueueReason;

export interface GrammarSrsQueueEntry {
  grammarId: string;
  /** The ONE face this due occasion serves (NOT part of the identity). */
  mode: GrammarSrsMode;
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** The grammar's ONE underlying FSRS Card. */
  schedule?: {
    state: number;
    stability: number;
    difficulty: number;
    due: Date;
    last_review?: Date | null;
    reps: number;
    lapses: number;
  };
  band: GrammarSrsBand;
  rank: number;
  weakness: number;
  reason: GrammarSrsQueueReason;
  /** CP7: the learning-band entry entered through the learn-ahead window. */
  early?: boolean;
}

export function grammarSrsPriority(e: { band?: GrammarSrsBand; rank?: number }): number[] {
  return modeBandPriority(e);
}

/** The grammar-level due queue — ONE ENTRY PER GRAMMAR per due occasion. */
export function buildGrammarSrsQueueWithCount(
  cards: readonly GrammarSrsCard[],
  now: Date,
  limit: number,
): { entries: GrammarSrsQueueEntry[]; dueCount: number } {
  const items = cards
    .filter((c) => (c.validModes ?? GRAMMAR_SRS_MODES).length > 0)
    .map((c) => ({
      id: c.grammarId,
      core: {
        card: c.card,
        modeStats: c.modeStats,
        introducedAt: c.introducedAt,
        phase: c.phase,
        validModes: c.validModes ?? GRAMMAR_SRS_MODES,
      } as const,
    }));
  /* the UNCAPPED due count — every due primary item, never the sliced
   * runner deck: the count and the queue share ONE due-filter pass. */
  const built = buildModeQueue(items, GRAMMAR_SRS_MODES, GRAMMAR_SRS_MODE_INDEX, now);
  const dueCount = built.length;
  const ranked = built.slice(0, Math.max(limit, 0));
  ranked.forEach((e, index) => {
    e.rank = index;
  });
  const entries: GrammarSrsQueueEntry[] = ranked.map((e) => ({
    grammarId: e.id,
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

export function buildGrammarSrsQueue(cards: readonly GrammarSrsCard[], now: Date, limit = 20): GrammarSrsQueueEntry[] {
  return buildGrammarSrsQueueWithCount(cards, now, limit).entries;
}
