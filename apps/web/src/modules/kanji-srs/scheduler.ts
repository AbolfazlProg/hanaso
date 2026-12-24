/**
 * HANASO — KANJI-SRS WORD-LEVEL SRS (owner mission 2026-12-14 «یک کارت اصلی،
 * یک FSRS»; KANJI-REVIEW 2026-12-18 «سیستم آموزش و مرور تطبیقی کانجی»).
 *
 * THE ARCHITECTURAL LAW (the same generic law as vocab/kana/grammar):
 *   ONE kanji = ONE Review Item = ONE FSRS Card = ONE primary due date.
 *
 * The kanji's review methods are the THREE FACETS (§۲/§۶ — the grammar
 * three-face law applied to kanji):
 *
 *   A. meaning — شناخت شکل و مفهوم: see the glyph → recall the CONCEPT.
 *                The glyph is the front; the concept is the answer.
 *   B. reading — کاربرد در واژگان و خواندن: see ≥2 TAUGHT words carrying the
 *                kanji (NO readings/furigana before the answer) → recall
 *                each word's reading.
 *   C. writing — نوشتن از حافظه: see the clue words' kana readings + Persian
 *                meanings + a semantic hint → WRITE the kanji from memory
 *                (the glyph never appears on the front).
 *
 * All three ride the kanji's ONE card as assessment facets:
 *
 *   layer 1 — FSRS (`applyKanjiSrsReview` → the generic applyModeReview): the
 *             four Anki buttons advance the kanji's single schedule. Again
 *             moves the card into Relearning — never a second card.
 *   layer 2 — Coverage + Adaptive Facet Selection (`predictNextKanjiFacet`),
 *             the KANJI-SPECIFIC law (§۶ «پوشش اولیه و انتخاب تطبیقی»):
 *
 *     · THE FIRST TWO VALID REVIEWS of a kanji rotate the facets in the
 *       canonical order (meaning → reading) — «سه وجه به‌صورت چرخشی و
 *       متوازن فرصت تمرین داشته باشند». The button choices in these two
 *       turns NEVER bias the selector (no relearning repeat, no
 *       performance signal — only the review COUNT advances the rotation);
 *       the ratings still register in the standard FSRS exactly once.
 *     · FROM THE THIRD REVIEW ON, the selection is ADAPTIVE over the real
 *       per-facet history: Again ↑ the facet's need strongly, Hard ↑ less,
 *       Good ↓ a little, Easy ↓ more — plus the relearning exception (a
 *       just-failed facet repeats on its minute step) and the starvation
 *       guard: a facet never graded yet stays a candidate (includeUnseen)
 *       so no facet is ever removed forever — «هیچ وجهی را برای همیشه
 *       حذف نکن».
 *
 * THE QUEUE LAW: ONE entry per kanji per due occasion; one display, ONE
 * active facet. Coverage respects the FSRS due gate.
 *
 * THE WRITE LAW (§۶ Skip): only a graded retrieval (again/hard/good/easy)
 * writes a facet's performance row or moves the selection. A skip NEVER
 * touches the FSRS card, the facet stats, or the rotation — the skipped
 * kanji returns (at the end of the same session) with the SAME facet,
 * because the facet is a pure function of the card state.
 */
import { createEmptyCard, type Card } from '@/modules/fsrs';
import type { FsrsRating } from '@/modules/fsrs/integration';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import {
  applyModeReview,
  buildModeQueue,
  ensureCoverageModes,
  modeBandPriority,
  modeSelectionNeed,
  modeWeakness,
  normalizeModePerf,
  relearningRepeatMode,
  selectAdaptiveMode,
  type ModeBand,
  type ModePerf,
  type ModeQueueReason,
} from '@/modules/review/mode-engine';

/* ------------------------------------------------------------------ facets */

/** The kanji's three review facets — in the canonical coverage-rotation
 *  order (A. meaning → B. reading → C. writing). Do not reorder: the array
 *  order IS the coverage rotation order, and the meaning facet comes first
 *  (recognition before production). */
export const KANJI_SRS_MODES = ['meaning', 'reading', 'writing'] as const;

export type KanjiSrsMode = (typeof KANJI_SRS_MODES)[number];

export const KANJI_SRS_MODE_LABELS_FA: Record<KanjiSrsMode, string> = {
  meaning: 'شناخت — شکل کانجی → مفهوم',
  reading: 'خواندن در واژگان — واژه‌ها → خوانش',
  writing: 'نوشتن از حافظه — معنی و خوانش → شکل کانجی',
};

/** Persian task instruction on the front (the front's ONLY guidance). */
export const KANJI_SRS_MODE_TASK_FA: Record<KanjiSrsMode, string> = {
  meaning: 'این کانجی چه مفهومی دارد؟ مفهوم اصلی آن را از حافظه بیاور.',
  reading: 'خوانش هر واژه را از حافظه بیاور — خوانش‌ها و فوریگانا را نمی‌بینی.',
  writing: 'کانجی مشترک این واژه‌ها را از حافظه در کادر بنویس.',
};

export function isKanjiSrsMode(value: string): value is KanjiSrsMode {
  return (KANJI_SRS_MODES as readonly string[]).includes(value);
}

export const KANJI_SRS_MODE_INDEX: Record<KanjiSrsMode, number> = Object.fromEntries(
  KANJI_SRS_MODES.map((m, i) => [m, i]),
) as Record<KanjiSrsMode, number>;

/** §۶ «پوشش اولیه»: the number of graded reviews the rotation owns — the
 *  first TWO valid reviews of a kanji. From the third review on, the
 *  adaptive selector takes over. */
export const KANJI_COVERAGE_REVIEWS = 2;

/* ------------------------------------------------- per-facet performance */

export type KanjiModePerf = ModePerf;

export function normalizeKanjiModePerf(perf: Partial<KanjiModePerf> | undefined): KanjiModePerf {
  return normalizeModePerf(perf);
}

/** Normalize a persisted modeStats row: the pre-2026-12-18 engine used the
 *  two-mode recognition/writing pair; the meaning facet IS the recognition
 *  direction (see the glyph → recall the meaning), so its history carries
 *  over honestly — never reset, never guessed. Idempotent. */
export function normalizeKanjiModeStats(
  modeStats: Partial<Record<string, KanjiModePerf>> | undefined | null,
): Partial<Record<KanjiSrsMode, KanjiModePerf>> {
  const out: Partial<Record<KanjiSrsMode, KanjiModePerf>> = {};
  if (!modeStats) return out;
  for (const [mode, perf] of Object.entries(modeStats)) {
    if (mode === 'recognition') {
      if (!out.meaning) out.meaning = normalizeModePerf(perf);
      continue;
    }
    if ((KANJI_SRS_MODES as readonly string[]).includes(mode)) {
      out[mode as KanjiSrsMode] = normalizeModePerf(perf);
    }
  }
  return out;
}

/* ------------------------------------------------------------------ the card */

/** One kanji's logical review item: ONE FSRS card + the per-facet bookkeeping. */
export interface KanjiSrsCard {
  /** The kanji registry id (`kj-4eba`, …). */
  kanjiId: string;
  /** The station whose completion created this card (traceability). */
  enrolledStation: string | null;
  /** THE single FSRS card — the one schedule and the one due date. */
  card: Card;
  /** Per-facet performance (jsonb-persistable). */
  modeStats: Partial<Record<KanjiSrsMode, KanjiModePerf>>;
  /** First-served instant per facet (ISO strings). */
  introducedAt: Partial<Record<KanjiSrsMode, string>>;
  /** 'coverage' while the kanji has fewer than two graded reviews, then
   *  'adaptive' (the kanji-specific law — NOT the generic per-mode cycle). */
  phase: 'coverage' | 'adaptive';
  enrolledAt: string;
  updatedAt: string;
  /** Resolved at read time by the store from the CONTENT registry (a facet
   *  is valid only when its content exists) — never persisted. */
  validModes?: readonly KanjiSrsMode[];
}

/** The kanji-specific phase law (§۶): the first TWO graded reviews are the
 *  coverage rotation; from the third review on, adaptive. The FSRS card's
 *  `reps` is the honest review count (legacy-carried cards enter adaptive
 *  immediately — their first two reviews already happened). */
export function derivedKanjiPhase(core: Pick<KanjiSrsCard, 'card' | 'modeStats'>): 'coverage' | 'adaptive' {
  return core.card.reps < KANJI_COVERAGE_REVIEWS ? 'coverage' : 'adaptive';
}

/** The graded-review count that drives the rotation (FSRS reps — the truth). */
export function kanjiGradedReviews(core: Pick<KanjiSrsCard, 'card' | 'modeStats'>): number {
  return core.card.reps;
}

export function kanjiModeCovered(card: Pick<KanjiSrsCard, 'modeStats'>, mode: KanjiSrsMode): boolean {
  return (card.modeStats[mode]?.timesSeen ?? 0) >= 1;
}

/** Create the kanji's ONE review item. The FSRS card starts New (due now). */
export function createKanjiSrsCard(
  kanjiId: string,
  station: string | null,
  now: Date,
  validModes: readonly KanjiSrsMode[],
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
  card.phase = derivedKanjiPhase(card);
  return card;
}

/** The incremental coverage migration (idempotent; never touches the FSRS
 *  card, never resets a due date — it only materializes perf rows + first
 *  served instants so the library/queue see the full facet set). */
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
      phase: derivedKanjiPhase({ card: core.card, modeStats: core.modeStats }),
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
 *  once, the SERVED facet's performance row updates, the kanji-specific
 *  phase re-derives. Again moves the card into Relearning — never a second
 *  card. */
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
    phase: derivedKanjiPhase({ card: core.card, modeStats: core.modeStats }),
    validModes: core.validModes,
    updatedAt: now.toISOString(),
  };
  return { kanjiId: input.kanjiId, mode: input.mode, card: next, dueAfter, stateAfter };
}

export function weaknessOfKanji(card: KanjiSrsCard, mode: KanjiSrsMode): number {
  return modeWeakness(kanjiCoreOf(card), mode);
}

export function kanjiSelectionNeed(card: KanjiSrsCard, mode: KanjiSrsMode, now: Date = new Date()): number {
  return modeSelectionNeed(kanjiCoreOf(card), mode, now);
}

function kanjiCoreOf(card: KanjiSrsCard) {
  return {
    card: card.card,
    modeStats: card.modeStats,
    introducedAt: card.introducedAt,
    phase: card.phase,
    ...(card.validModes !== undefined ? { validModes: card.validModes } : {}),
  };
}

export function selectAdaptiveKanjiMode(
  card: KanjiSrsCard,
  validModes: readonly KanjiSrsMode[],
  now: Date = new Date(),
): KanjiSrsMode | null {
  /* includeUnseen (§۶): a never-served facet stays a candidate — the
   * rotation covers only two of the three facets, so the third one's FIRST
   * turn happens through the adaptive selector's starvation guard. No facet
   * is ever removed forever. */
  return selectAdaptiveMode(kanjiCoreOf(card), validModes, KANJI_SRS_MODE_INDEX, now, true);
}

/**
 * THE FACET SELECTOR — the single facet served next for this kanji's due
 * occasion. Pure, deterministic: a refresh, a flip or a re-serve after a
 * skip lands on the SAME facet (a skip never advances the selection).
 *
 * §۶ «پوشش اولیه و انتخاب تطبیقی»:
 *  · the first TWO valid reviews rotate the facets (canonical order) — the
 *    button choices in these turns never bias the selector (NO relearning
 *    repeat during coverage);
 *  · from the third review on: the relearning exception (a just-failed
 *    facet repeats on its minute step), then the weakness-ordered adaptive
 *    choice with unseen facets included.
 */
export function predictNextKanjiFacet(
  card: KanjiSrsCard,
  now: Date = new Date(),
  validModes?: readonly KanjiSrsMode[],
): KanjiSrsMode | null {
  const valid = validModes ?? card.validModes ?? KANJI_SRS_MODES;
  if (valid.length === 0) return null;
  const reviews = kanjiGradedReviews(card);
  if (reviews < KANJI_COVERAGE_REVIEWS) {
    /* the rotation: review #1 → valid[0] (meaning), review #2 → valid[1]
     * (reading). Deterministic, order-driven — a rating NEVER deflects it. */
    return valid[Math.min(reviews, valid.length - 1)]!;
  }
  const repeat = relearningRepeatMode(kanjiCoreOf(card), valid);
  if (repeat !== null) return repeat;
  return selectAdaptiveKanjiMode(card, valid, now);
}

/* ------------------------------------------------------------------ queue */

export type KanjiSrsBand = ModeBand;
export type KanjiSrsQueueReason = ModeQueueReason;

export interface KanjiSrsQueueEntry {
  kanjiId: string;
  /** The ONE facet this due occasion serves (NOT part of the identity). */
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
  /** CP7: the learning-band entry entered through the learn-ahead window. */
  early?: boolean;
}

export function kanjiSrsPriority(e: { band?: KanjiSrsBand; rank?: number }): number[] {
  return modeBandPriority(e);
}

/** The kanji-level due queue — ONE ENTRY PER KANJI per due occasion, with the
 *  kanji-specific selector/phase laws injected into the generic builder. */
export function buildKanjiSrsQueueWithCount(
  cards: readonly KanjiSrsCard[],
  now: Date,
  limit: number,
): { entries: KanjiSrsQueueEntry[]; dueCount: number } {
  const items = cards
    .filter((c) => (c.validModes ?? KANJI_SRS_MODES).length > 0)
    .map((c) => ({
      id: c.kanjiId,
      core: {
        card: c.card,
        modeStats: c.modeStats,
        introducedAt: c.introducedAt,
        phase: c.phase,
        validModes: c.validModes ?? KANJI_SRS_MODES,
      } as const,
    }));
  /* the UNCAPPED due count — every due primary item, never the sliced
   * runner deck: the count and the queue share ONE due-filter pass. The
   * kanji laws inject through the additive overrides: the facet selector and
   * the two-review coverage phase. */
  const built = buildModeQueue(items, KANJI_SRS_MODES, KANJI_SRS_MODE_INDEX, now, {
    predictMode: (core, valid, _modeIndex, nowArg) =>
      predictNextKanjiFacet(
        {
          kanjiId: '',
          enrolledStation: null,
          card: core.card,
          modeStats: core.modeStats,
          introducedAt: core.introducedAt,
          phase: core.phase,
          enrolledAt: '',
          updatedAt: '',
          validModes: core.validModes,
        },
        nowArg,
        valid,
      ),
    phaseOf: (core) => derivedKanjiPhase(core),
    firstRoundOf: (core, mode) => (core.modeStats[mode]?.coverageShown ?? 0) === 0,
  });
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
    ...(e.early ? { early: true } : {}),
  }));
  return { entries, dueCount };
}

export function buildKanjiSrsQueue(cards: readonly KanjiSrsCard[], now: Date, limit = 20): KanjiSrsQueueEntry[] {
  return buildKanjiSrsQueueWithCount(cards, now, limit).entries;
}

/* -------------------------------------------------- the retired two-mode era */

/**
 * @deprecated The pre-2026-12-18 two-mode era (recognition/writing) — kept
 * ONLY so the legacy migration and the old revlog rows can be read. The
 * meaning facet IS the recognition direction; `kanjiFaceItemId` stays for
 * the legacy carry bookkeeping.
 */
export const KANJI_LEGACY_MODES = ['recognition', 'writing'] as const;
export type KanjiLegacyMode = (typeof KANJI_LEGACY_MODES)[number];
