/**
 * HANASO — KANJI-SRS WORD-LEVEL SRS (owner mission 2026-12-14 «اصلاح معماری
 * اصلی Review»: one primary card, one FSRS, per-type modes — for EVERY
 * content type).
 *
 * THE ARCHITECTURAL LAW (the same generic law as vocab/kana):
 *   ONE kanji = ONE Review Item = ONE FSRS Card = ONE primary due date.
 *
 * The kanji's review methods are recognition (see the character → recall its
 * meanings/readings) and writing (see the meaning/readings → produce the
 * character and its stroke order) — the old legacy `kj-rec-*`/`kj-wri-*` PAIR
 * was exactly the facet-as-independent-card violation this mission retires:
 * two FSRS schedules for one kanji. Both methods now ride the kanji's ONE
 * card as assessment modes:
 *
 *   layer 1 — FSRS (`applyKanjiSrsReview` → the generic applyModeReview): the
 *             four Anki buttons advance the kanji's single schedule. Again
 *             moves the card into Relearning — never a second card.
 *   layer 2 — Coverage + Adaptive Mode Selection: recognition is covered
 *             first (the two-phase gate becomes a MODE VALIDITY law:
 *             `writing` becomes a valid method only after the recognition
 *             mode has been graded at least once — a kanji the learner has
 *             never recognized is never asked to be produced); afterwards
 *             the weakness-ordered selector picks the method.
 *
 * THE QUEUE LAW: ONE entry per kanji per due occasion; one display, ONE
 * active method. Coverage respects the FSRS due gate.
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

/* ------------------------------------------------------------------ modes */

/** The kanji's review methods — in the canonical coverage order. Recognition
 *  first; writing joins once recognition has been graded at least once (the
 *  two-phase gate as a mode-validity law). Do not reorder. */
export const KANJI_SRS_MODES = ['recognition', 'writing'] as const;

export type KanjiSrsMode = (typeof KANJI_SRS_MODES)[number];

export const KANJI_SRS_MODE_LABELS_FA: Record<KanjiSrsMode, string> = {
  recognition: 'تشخیص — شکل کانجی → معنا و خوانش',
  writing: 'نوشتن — معنا و خوانش → شکل کانجی با ترتیب ضربه‌ها',
};

/** Persian task instruction on the front (the front's ONLY guidance). */
export const KANJI_SRS_MODE_TASK_FA: Record<KanjiSrsMode, string> = {
  recognition: 'کانجی را ببین و معنا و خوانش‌هایش را به یاد بیاور.',
  writing: 'معنی و خوانش را ببین و شکل کانجی (و ترتیب ضربه‌هایش) را به یاد بیاور.',
};

export function isKanjiSrsMode(value: string): value is KanjiSrsMode {
  return (KANJI_SRS_MODES as readonly string[]).includes(value);
}

export const KANJI_SRS_MODE_INDEX: Record<KanjiSrsMode, number> = Object.fromEntries(
  KANJI_SRS_MODES.map((m, i) => [m, i]),
) as Record<KanjiSrsMode, number>;

/* ------------------------------------------------- per-mode performance */

export type KanjiModePerf = ModePerf;

export function normalizeKanjiModePerf(perf: Partial<KanjiModePerf> | undefined): KanjiModePerf {
  return normalizeModePerf(perf);
}

/* ------------------------------------------------------------------ the card */

/** One kanji's logical review item: ONE FSRS card + the per-mode bookkeeping. */
export interface KanjiSrsCard {
  /** The kanji registry id (`kj-65e5`, …). */
  kanjiId: string;
  /** The station whose completion created this card (traceability). */
  enrolledStation: string | null;
  /** THE single FSRS card — the one schedule and the one due date. */
  card: Card;
  /** Per-mode performance (jsonb-persistable). */
  modeStats: Partial<Record<KanjiSrsMode, KanjiModePerf>>;
  /** First-served instant per mode (ISO strings). */
  introducedAt: Partial<Record<KanjiSrsMode, string>>;
  /** 'coverage' while any valid mode is not coverage-complete, then 'adaptive'. */
  phase: 'coverage' | 'adaptive';
  enrolledAt: string;
  updatedAt: string;
  /** Resolved at read time by the store — recognition first, writing joins
   *  after the recognition mode's first graded encounter. */
  validModes?: readonly KanjiSrsMode[];
}

export function kanjiModeCoverageComplete(perf: KanjiModePerf | undefined): boolean {
  return modeCoverageComplete(perf);
}

export function kanjiModeCovered(card: Pick<KanjiSrsCard, 'modeStats'>, mode: KanjiSrsMode): boolean {
  return (card.modeStats[mode]?.timesSeen ?? 0) >= 1;
}

export function derivedKanjiPhase(
  card: Pick<KanjiSrsCard, 'modeStats'>,
  modes: readonly KanjiSrsMode[] = KANJI_SRS_MODES,
): 'coverage' | 'adaptive' {
  return derivedModePhase({ modeStats: card.modeStats }, modes);
}

/** Resolve the kanji's VALID mode set at read time: recognition is always
 *  valid; writing joins once the recognition mode has been graded at least
 *  once (the two-phase gate as a mode-validity law — a kanji never
 *  recognized is never asked to be produced). */
export function validKanjiModes(card: Pick<KanjiSrsCard, 'modeStats'>): KanjiSrsMode[] {
  const modes: KanjiSrsMode[] = ['recognition'];
  if (kanjiModeCovered(card, 'recognition')) modes.push('writing');
  return modes;
}

/** Create the kanji's ONE review item. The FSRS card starts New (due now). */
export function createKanjiSrsCard(
  kanjiId: string,
  station: string | null,
  now: Date,
  validModes: readonly KanjiSrsMode[] = ['recognition'],
): KanjiSrsCard {
  const card: KanjiSrsCard = {
    kanjiId,
    enrolledStation: station,
    card: createEmptyCard(now),
    modeStats: {},
    introducedAt: {},
    phase: 'coverage',
    enrolledAt: now.toISOString(),
    updatedAt: now.toISOString(),
    validModes,
  };
  card.phase = derivedKanjiPhase(card, validModes);
  return card;
}

/** The incremental coverage migration (idempotent; never touches the FSRS
 *  card, never resets a due date). */
export function ensureCoverageKanjiModes(
  card: KanjiSrsCard,
  now: Date,
  validModes: readonly KanjiSrsMode[],
): { card: KanjiSrsCard; added: KanjiSrsMode[] } {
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

export interface KanjiSrsReviewInput {
  kanjiId: string;
  mode: KanjiSrsMode;
  rating: FsrsRating;
  validModes?: readonly KanjiSrsMode[];
}

export interface KanjiSrsReviewOutcome {
  kanjiId: string;
  mode: KanjiSrsMode;
  card: KanjiSrsCard;
  dueAfter: string;
  stateAfter: number;
}

/** Apply one graded retrieval: the kanji's single FSRS card advances exactly
 *  once, the mode's performance row updates, the phase re-derives. Again
 *  moves the card into Relearning — never a second card. */
export function applyKanjiSrsReview(
  card: KanjiSrsCard,
  input: KanjiSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): KanjiSrsReviewOutcome {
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
  const next: KanjiSrsCard = {
    ...card,
    card: core.card,
    modeStats: core.modeStats,
    introducedAt: core.introducedAt,
    phase: core.phase,
    validModes: core.validModes,
    updatedAt: now.toISOString(),
  };
  return { kanjiId: input.kanjiId, mode: input.mode, card: next, dueAfter, stateAfter };
}

export function weaknessOfKanji(card: KanjiSrsCard, mode: KanjiSrsMode): number {
  return modeWeakness(
    { card: card.card, modeStats: card.modeStats, introducedAt: card.introducedAt, phase: card.phase },
    mode,
  );
}

export function kanjiSelectionNeed(card: KanjiSrsCard, mode: KanjiSrsMode, now: Date = new Date()): number {
  return modeSelectionNeed(
    { card: card.card, modeStats: card.modeStats, introducedAt: card.introducedAt, phase: card.phase },
    mode,
    now,
  );
}

export function selectAdaptiveKanjiMode(
  card: KanjiSrsCard,
  validModes: readonly KanjiSrsMode[],
  now: Date = new Date(),
): KanjiSrsMode | null {
  return selectAdaptiveMode(
    {
      card: card.card,
      modeStats: card.modeStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validModes,
    },
    validModes,
    KANJI_SRS_MODE_INDEX,
    now,
  );
}

/** THE MODE SELECTOR — the single method served next for this kanji's due
 *  occasion. Pure, deterministic: refresh/skip re-serve lands on the SAME
 *  method. */
export function predictNextKanjiMode(card: KanjiSrsCard, now: Date = new Date()): KanjiSrsMode | null {
  return predictNextMode(
    {
      card: card.card,
      modeStats: card.modeStats,
      introducedAt: card.introducedAt,
      phase: card.phase,
      validModes: card.validModes,
    },
    card.validModes ?? validKanjiModes(card),
    KANJI_SRS_MODE_INDEX,
    now,
  );
}

/* ------------------------------------------------------------------ queue */

export type KanjiSrsBand = ModeBand;
export type KanjiSrsQueueReason = ModeQueueReason;

export interface KanjiSrsQueueEntry {
  kanjiId: string;
  /** The ONE method this due occasion serves (NOT part of the identity). */
  mode: KanjiSrsMode;
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** The kanji's ONE underlying FSRS Card. */
  schedule?: {
    state: number;
    stability: number;
    difficulty: number;
    due: Date;
    last_review?: Date | null;
    reps: number;
    lapses: number;
  };
  band: KanjiSrsBand;
  rank: number;
  weakness: number;
  reason: KanjiSrsQueueReason;
}

export function kanjiSrsPriority(e: { band?: KanjiSrsBand; rank?: number }): number[] {
  return modeBandPriority(e);
}

/** The kanji-level due queue — ONE ENTRY PER KANJI per due occasion. */
export function buildKanjiSrsQueueWithCount(
  cards: readonly KanjiSrsCard[],
  now: Date,
  limit: number,
): { entries: KanjiSrsQueueEntry[]; dueCount: number } {
  const items = cards
    .filter((c) => (c.validModes ?? validKanjiModes(c)).length > 0)
    .map((c) => ({
      id: c.kanjiId,
      core: {
        card: c.card,
        modeStats: c.modeStats,
        introducedAt: c.introducedAt,
        phase: c.phase,
        validModes: c.validModes ?? validKanjiModes(c),
      } as const,
    }));
  /* the UNCAPPED due count — every due primary item, never the sliced
   * runner deck: the count and the queue share ONE due-filter pass. */
  const built = buildModeQueue(items, KANJI_SRS_MODES, KANJI_SRS_MODE_INDEX, now);
  const dueCount = built.length;
  const ranked = built.slice(0, Math.max(limit, 0));
  ranked.forEach((e, index) => {
    e.rank = index;
  });
  const entries: KanjiSrsQueueEntry[] = ranked.map((e) => ({
    kanjiId: e.id,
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
  }));
  return { entries, dueCount };
}

export function buildKanjiSrsQueue(cards: readonly KanjiSrsCard[], now: Date, limit = 20): KanjiSrsQueueEntry[] {
  return buildKanjiSrsQueueWithCount(cards, now, limit).entries;
}
