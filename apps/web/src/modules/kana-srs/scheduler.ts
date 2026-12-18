/**
 * HANASO — KANA-SRS WORD-LEVEL SRS (owner mission 2026-12-11 «ادغام سیستم
 * جدید Review»: one card per content item, all review types on one law).
 *
 * THE ARCHITECTURAL LAW (shared with the vocab engine):
 *   ONE kana character = ONE Review Item = ONE FSRS Card = ONE primary due date.
 *
 * The four review methods (recognition / listening / writing / speaking) are
 * NOT independent cards and do NOT own FSRS schedules. They are the ASSESSMENT
 * MODES of that one card. FSRS decides WHEN the kana is reviewed; the Mode
 * Selector decides WHICH method measures it on that occasion.
 *
 *   layer 1 — FSRS: the four Anki buttons advance the kana's single schedule.
 *   layer 2 — Coverage + Adaptive Mode Selection: the first cycle experiences
 *             every mode in the canonical order; afterwards the mode with the
 *             real weakness history is selected more often.
 *
 * Coverage never creates cards and never inflates the due count: a kana with
 * four uncovered modes is still ONE review item (the queue carries four
 * assessment turns for it, and the counter counts the kana once).
 */
import { createEmptyCard, fsrs, FSRS_PARAMETERS, Rating, type Card, type Grade } from '@/modules/fsrs';
import { engineFor, type FsrsProfile } from './engine';
import type { FsrsRating } from '@/modules/fsrs/integration';

/* ------------------------------------------------------------------ modes */

/** The FOUR review modes of one kana — IN THE COVERAGE ORDER the mission
 * defines. The array order IS the canonical order; do not reorder. */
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

/** One mode's real performance bookkeeping. Every field derives from real
 *  graded retrievals — no synthetic mastery score, no percentage. */
export interface KanaDimensionPerf {
  /** Graded at least once — the mode's first Coverage encounter happened. */
  covered: boolean;
  /** Times served inside the coverage cycle (before coverage completed). */
  coverageShown: number;
  /** Total graded encounters of this mode (coverage + adaptive). */
  timesSeen: number;
  /** Decayed counts of real weak ratings (half-life 14 days). */
  againCount: number;
  hardCount: number;
  /** Consecutive hard ratings (resets on any non-hard). */
  hardStreak: number;
  lastRating: FsrsRating | null;
  lastReviewedAt: string | null;
  /** The last few ratings (max 5) — the improvement/persistence trend. */
  lastRatings: FsrsRating[];
}

function emptyPerf(): KanaDimensionPerf {
  return {
    covered: false,
    coverageShown: 0,
    timesSeen: 0,
    againCount: 0,
    hardCount: 0,
    hardStreak: 0,
    lastRating: null,
    lastReviewedAt: null,
    lastRatings: [],
  };
}

/** The decay half-life (days) of weak-rating counts. */
const WEAK_DECAY_HALF_LIFE_DAYS = 14;

/** Normalize an old persisted perf row — never invents a rating. */
export function normalizeDimensionPerf(perf: Partial<KanaDimensionPerf> | undefined): KanaDimensionPerf {
  if (!perf) return emptyPerf();
  const timesSeen = Math.max(0, perf.timesSeen ?? perf.coverageShown ?? (perf.covered ? 1 : 0));
  const coverageShown = Math.max(0, perf.coverageShown ?? (perf.covered ? 1 : 0));
  const lastRating = perf.lastRating ?? null;
  return {
    covered: perf.covered ?? timesSeen > 0,
    coverageShown,
    timesSeen,
    againCount: perf.againCount ?? 0,
    hardCount: perf.hardCount ?? 0,
    hardStreak: perf.hardStreak ?? 0,
    lastRating,
    lastReviewedAt: perf.lastReviewedAt ?? null,
    lastRatings: perf.lastRatings ?? (lastRating ? [lastRating] : []),
  };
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
  if (!perf) return false;
  const shown = Math.max(perf.coverageShown, perf.timesSeen);
  if (shown <= 0) return false;
  if (shown >= 2) return true;
  return perf.lastRating === 'good' || perf.lastRating === 'easy';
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
  if (dimensions.length === 0) return 'adaptive';
  for (const dimension of dimensions) {
    if (!dimensionCoverageComplete(card.dimensionStats[dimension])) return 'coverage';
  }
  return 'adaptive';
}

/** Create the kana's ONE review item. The FSRS card starts New (due now). */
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

/** The incremental coverage migration (mission §۵): ensure every VALID mode
 *  has a performance row and a first-served instant. It never touches the
 *  kana's FSRS card, never resets a due date, and is idempotent. */
export function ensureCoverageDimensions(
  card: KanaSrsCard,
  now: Date,
  validDimensions: readonly KanaSrsDimension[],
): { card: KanaSrsCard; added: KanaSrsDimension[] } {
  const added: KanaSrsDimension[] = [];
  let dimensionStats = card.dimensionStats;
  let introducedAt = card.introducedAt;
  for (const dimension of validDimensions) {
    if (dimensionStats[dimension]) continue;
    dimensionStats = { ...dimensionStats, [dimension]: emptyPerf() };
    introducedAt = { ...introducedAt, [dimension]: now.toISOString() };
    added.push(dimension);
  }
  if (added.length === 0) {
    return { card: { ...card, validDimensions, phase: derivedPhase(card, validDimensions) }, added };
  }
  const next: KanaSrsCard = {
    ...card,
    dimensionStats,
    introducedAt,
    validDimensions,
    phase: derivedPhase({ dimensionStats }, validDimensions),
    updatedAt: now.toISOString(),
  };
  return { card: next, added };
}

/* ------------------------------------------------------------------ grading */

const GRADE_BY_RATING: Record<FsrsRating, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

/** A graded retrieval — the ONLY write path (the four Anki buttons land here).
 *  The rating advances the KANA's single FSRS card and records the mode's
 *  performance. It never creates a second schedule. */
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

function engine(profile?: FsrsProfile | null) {
  return profile ? engineFor(profile) : fsrs(FSRS_PARAMETERS);
}

/** Apply one graded retrieval: the kana's FSRS card advances (FSRS is the
 *  interval engine, untouched by mode selection), the mode's performance
 *  updates with the recency decay, and the phase re-derives. */
export function applyKanaSrsReview(
  card: KanaSrsCard,
  input: KanaSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): KanaSrsReviewOutcome {
  const engineInstance = engine(profile);
  const grade = GRADE_BY_RATING[input.rating];
  const { card: nextCard } = engineInstance.next(card.card, now, grade);

  const prev = normalizeDimensionPerf(card.dimensionStats[input.dimension]);
  const wasCoverageEncounter = !dimensionCoverageComplete(prev);
  const daysSince =
    prev.lastReviewedAt !== null ? Math.max(0, (now.getTime() - Date.parse(prev.lastReviewedAt)) / 86_400_000) : 0;
  const decay = Math.pow(2, -daysSince / WEAK_DECAY_HALF_LIFE_DAYS);
  const perf: KanaDimensionPerf = {
    covered: true,
    coverageShown: prev.coverageShown + (wasCoverageEncounter ? 1 : 0),
    timesSeen: prev.timesSeen + 1,
    againCount: prev.againCount * decay + (input.rating === 'again' ? 1 : 0),
    hardCount: prev.hardCount * decay + (input.rating === 'hard' ? 1 : 0),
    hardStreak: input.rating === 'hard' ? prev.hardStreak + 1 : 0,
    lastRating: input.rating,
    lastReviewedAt: now.toISOString(),
    lastRatings: [...prev.lastRatings, input.rating].slice(-5),
  };
  const dimensionStats = { ...card.dimensionStats, [input.dimension]: perf };
  const introducedAt = card.introducedAt[input.dimension]
    ? card.introducedAt
    : { ...card.introducedAt, [input.dimension]: now.toISOString() };
  const validDimensions = input.validDimensions ?? card.validDimensions ?? KANA_SRS_DIMENSIONS;

  const next: KanaSrsCard = {
    ...card,
    card: nextCard,
    dimensionStats,
    introducedAt,
    validDimensions,
    phase: derivedPhase({ dimensionStats }, validDimensions),
    updatedAt: now.toISOString(),
  };
  return {
    kanaId: input.kanaId,
    dimension: input.dimension,
    card: next,
    dueAfter: nextCard.due.toISOString(),
    stateAfter: Number(nextCard.state),
  };
}

/** The real-history weakness of one graded mode — the adaptive selection's
 *  core signal. Weak-rating counts, hard streaks and the last rating only —
 *  never a synthetic total. */
export function weaknessOf(card: KanaSrsCard, dimension: KanaSrsDimension): number {
  const perf = card.dimensionStats[dimension];
  if (!perf) return 0;
  const bonus = perf.lastRating === 'again' ? 2 : perf.lastRating === 'hard' ? 1 : 0;
  return 2 * perf.againCount + 1.5 * perf.hardCount + 1.5 * perf.hardStreak + bonus;
}

/* ------------------------------------------------------- adaptive selection */

function lastReviewedMs(card: KanaSrsCard, dimension: KanaSrsDimension): number {
  const iso = card.dimensionStats[dimension]?.lastReviewedAt;
  return iso ? Date.parse(iso) : Number.NEGATIVE_INFINITY;
}

/** The selection need of one mode — an INTERNAL priority, never a learner-
 *  facing score. It combines the real weakness, the recent trend, the mode's
 *  exposure, the recency of its last assessment, and a starvation guard. */
export function selectionNeed(card: KanaSrsCard, dimension: KanaSrsDimension, now: Date = new Date()): number {
  const perf = normalizeDimensionPerf(card.dimensionStats[dimension]);
  let need = weaknessOf(card, dimension);
  const lr = perf.lastRatings;
  if (lr.length >= 2) {
    const a = lr[lr.length - 2]!;
    const b = lr[lr.length - 1]!;
    const weak = (r: FsrsRating): boolean => r === 'again' || r === 'hard';
    if (weak(a) && weak(b))
      need += 1.5; // persistent weakness
    else if (weak(a) && !weak(b)) need -= 0.25; // improving — let it rest a little
  }
  const last = perf.lastReviewedAt ? Date.parse(perf.lastReviewedAt) : Number.NEGATIVE_INFINITY;
  const daysSince = Number.isFinite(last) ? Math.max(0, (now.getTime() - last) / 86_400_000) : Number.POSITIVE_INFINITY;
  if (Number.isFinite(daysSince)) need -= Math.max(0, 1 - daysSince / 2) * 0.25; // just-seen penalty
  need -= 0.2 * perf.timesSeen; // familiarity: do not over-test a known mode
  if (!Number.isFinite(daysSince) || daysSince > 21) need += 0.75; // starvation guard
  return need;
}

/** Choose ONE mode for a due adaptive occasion. Rules:
 *  1. a scheduled Learning/Relearning repeat may repeat the just-failed weak
 *     mode (the mission's explicit Relearning exception);
 *  2. otherwise the highest-need mode wins;
 *  3. the just-served mode is not repeated immediately when another mode has a
 *     real weakness (anti-consecutive);
 *  4. a mode never wins three occasions in a row while another mode has any
 *     weakness — no permanent dominance;
 *  5. deterministic tie-breaks: canonical order, then the oldest assessment. */
export function selectAdaptiveDimension(
  card: KanaSrsCard,
  validDimensions: readonly KanaSrsDimension[],
  now: Date = new Date(),
): KanaSrsDimension | null {
  const seen = validDimensions.filter((dimension) => (card.dimensionStats[dimension]?.timesSeen ?? 0) > 0);
  const candidates = seen.length > 0 ? seen : [...validDimensions];
  if (candidates.length === 0) return null;

  const lastDimension = candidates.reduce((best, dimension) =>
    lastReviewedMs(card, dimension) > lastReviewedMs(card, best) ? dimension : best,
  );
  const lastPerf = card.dimensionStats[lastDimension!];
  const lastWeak = lastPerf?.lastRating === 'again' || lastPerf?.lastRating === 'hard';
  const relearning = Number(card.card.state) === 1 || Number(card.card.state) === 3;
  if (relearning && lastWeak && lastDimension) return lastDimension;

  const scored = candidates
    .map((dimension) => ({
      dimension,
      need: selectionNeed(card, dimension, now),
      idx: KANA_SRS_DIMENSION_INDEX[dimension],
      last: lastReviewedMs(card, dimension),
    }))
    .sort((a, b) => b.need - a.need || a.idx - b.idx || a.last - b.last || (a.dimension < b.dimension ? -1 : 1));
  const top = scored[0]!;

  // anti-consecutive: if the winner is the just-served mode and another mode
  // has a real weakness, give that mode the turn.
  if (top.dimension === lastDimension && scored.length > 1) {
    const alternative = scored.slice(1).find((s) => weaknessOf(card, s.dimension) > 0);
    if (alternative) return alternative.dimension;
  }
  // no three-in-a-row: the two most recent modes both being the winner means
  // the winner has already repeated once — rotate to a real weakness.
  const recent = [...candidates]
    .sort(
      (a, b) =>
        lastReviewedMs(card, b) - lastReviewedMs(card, a) || KANA_SRS_DIMENSION_INDEX[a] - KANA_SRS_DIMENSION_INDEX[b],
    )
    .slice(0, 2);
  if (recent.length === 2 && recent.every((d) => d === top.dimension)) {
    const alternative = scored.slice(1).find((s) => weaknessOf(card, s.dimension) > 0);
    if (alternative) return alternative.dimension;
  }
  return top.dimension;
}

/** Pick the single second-round coverage mode for a due occasion. */
function pickCoverageSecond(
  card: KanaSrsCard,
  dimensions: readonly KanaSrsDimension[],
  now: Date,
): KanaSrsDimension | null {
  return (
    [...dimensions].sort((a, b) => {
      const na = selectionNeed(card, a, now);
      const nb = selectionNeed(card, b, now);
      if (na !== nb) return nb - na;
      const la = lastReviewedMs(card, a);
      const lb = lastReviewedMs(card, b);
      if (la !== lb) return la - lb;
      return KANA_SRS_DIMENSION_INDEX[a] - KANA_SRS_DIMENSION_INDEX[b];
    })[0] ?? null
  );
}

/** The mode the scheduler would serve NEXT for this kana (observability). */
export function predictNextDimension(card: KanaSrsCard, now: Date = new Date()): KanaSrsDimension | null {
  const valid = card.validDimensions ?? KANA_SRS_DIMENSIONS;
  if (valid.length === 0) return null;
  const phase = derivedPhase(card, valid);
  if (phase === 'coverage') {
    const firstRound = valid.filter((d) => (card.dimensionStats[d]?.coverageShown ?? 0) === 0);
    if (firstRound.length > 0) return firstRound[0]!;
    const uncovered = valid.filter((d) => !dimensionCoverageComplete(card.dimensionStats[d]));
    if (uncovered.length > 0) return pickCoverageSecond(card, uncovered, now);
  }
  return selectAdaptiveDimension(card, valid, now);
}

/* ------------------------------------------------------------------ queue */

/** The session bands. `steps` = a kana-level Learning/Relearning repeat that
 *  is due now; `coverage` = a first- or second-round coverage encounter;
 *  `adaptive` = a due kana measured by the Mode Selector. */
export type KanaSrsBand = 'steps' | 'coverage' | 'adaptive';

export type KanaSrsQueueReason = 'coverage-first' | 'coverage-second' | 'adaptive';

export interface KanaSrsQueueEntry {
  kanaId: string;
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
}

const BAND_ORDER: Record<KanaSrsBand, number> = { steps: 0, coverage: 1, adaptive: 2 };

/** The scheduler's TOTAL order over queue entries — [band, rank]. Exported so
 *  the pinned-session reconcile and Review All merge the SAME priority. */
export function kanaSrsPriority(e: { band?: KanaSrsBand; rank?: number }): number[] {
  return [e.band !== undefined ? BAND_ORDER[e.band] : 9, e.rank ?? Number.MAX_SAFE_INTEGER];
}

/** Spread consecutive same-kana entries apart when another kana exists in the
 *  same due-time group. Deterministic; a single-kana group stays adjacent. */
function spreadKana<T extends { kanaId: string }>(entries: T[]): T[] {
  const out: T[] = [];
  let lastKana: string | null = null;
  const pending: T[] = [];
  const emit = (e: T): void => {
    out.push(e);
    lastKana = e.kanaId;
  };
  for (const e of entries) {
    if (e.kanaId === lastKana) {
      pending.push(e);
      continue;
    }
    emit(e);
    while (pending.length > 0) emit(pending.shift()!);
  }
  while (pending.length > 0) emit(pending.shift()!);
  return out;
}

interface InternalEntry extends KanaSrsQueueEntry {
  dueMs: number;
  dimensionIdx: number;
}

/**
 * The word-level due queue. Bands and ordering:
 *  - a Learning/Relearning kana due now → `steps` (the real minute step);
 *  - a coverage kana's never-graded modes → `coverage` first-round turns,
 *    served NOW in the canonical tier-major order (the initial assessment
 *    cycle is the one explicit exception to the FSRS due gate);
 *  - a coverage kana whose first round is complete → ONE second-round turn
 *    for an incomplete mode, only when the kana's FSRS card is due now;
 *  - an adaptive kana due now → ONE turn with the Mode Selector's mode.
 * Due-time order is primary across bands; within the same due instant the band
 * order applies, then the canonical mode order, then the kana id. Same-kana
 * turns are spread within an equal-due group when another kana exists.
 */
export function buildKanaSrsQueueWithCount(
  cards: readonly KanaSrsCard[],
  now: Date,
  limit: number,
): { entries: KanaSrsQueueEntry[]; dueCount: number } {
  const entries: InternalEntry[] = [];
  for (const card of cards) {
    const valid = card.validDimensions ?? KANA_SRS_DIMENSIONS;
    if (valid.length === 0) continue;
    const phase = derivedPhase(card, valid);
    const dueMs = card.card.due.getTime();
    const dueNow = dueMs <= now.getTime();
    const state = Number(card.card.state);
    const learning = state === 1 || state === 3;
    const base = {
      kanaId: card.kanaId,
      isFocus: false,
      state,
      schedule: {
        state,
        stability: card.card.stability,
        difficulty: card.card.difficulty,
        due: card.card.due,
        ...(card.card.last_review ? { last_review: card.card.last_review } : {}),
        reps: card.card.reps,
        lapses: card.card.lapses,
      },
    };

    if (phase === 'coverage') {
      const uncovered = valid.filter((d) => !dimensionCoverageComplete(card.dimensionStats[d]));
      const firstRound = uncovered.filter((d) => (card.dimensionStats[d]?.coverageShown ?? 0) === 0);
      for (const dimension of firstRound) {
        entries.push({
          ...base,
          dimension,
          dueAt: now.toISOString(),
          dueMs: now.getTime(),
          band: 'coverage',
          rank: 0,
          weakness: weaknessOf(card, dimension),
          reason: 'coverage-first',
          dimensionIdx: KANA_SRS_DIMENSION_INDEX[dimension],
          isFocus: weaknessOf(card, dimension) > 0,
        });
      }
      // A real Learning/Relearning step (first encounter Again/Hard) re-enters
      // the day's queue as soon as its FSRS due arrives — the mission's
      // explicit exception. ONE step per due occasion, never all at once.
      const stepCandidates = uncovered.filter(
        (d) =>
          (card.dimensionStats[d]?.coverageShown ?? 0) >= 1 &&
          (card.dimensionStats[d]?.lastRating === 'again' || card.dimensionStats[d]?.lastRating === 'hard') &&
          dueNow,
      );
      if (stepCandidates.length > 0) {
        const dimension = pickCoverageSecond(card, stepCandidates, now);
        if (dimension) {
          entries.push({
            ...base,
            dimension,
            dueAt: card.card.due.toISOString(),
            dueMs,
            band: learning ? 'steps' : 'coverage',
            rank: 0,
            weakness: weaknessOf(card, dimension),
            reason: 'coverage-second',
            dimensionIdx: KANA_SRS_DIMENSION_INDEX[dimension],
            isFocus: weaknessOf(card, dimension) > 0,
          });
        }
      }
      continue;
    }

    if (!dueNow) continue; // FSRS spacing is respected outside coverage
    const dimension = selectAdaptiveDimension(card, valid, now);
    if (!dimension) continue;
    entries.push({
      ...base,
      dimension,
      dueAt: card.card.due.toISOString(),
      dueMs,
      band: learning ? 'steps' : 'adaptive',
      rank: 0,
      weakness: weaknessOf(card, dimension),
      reason: 'adaptive',
      dimensionIdx: KANA_SRS_DIMENSION_INDEX[dimension],
      isFocus: weaknessOf(card, dimension) > 0,
    });
  }

  entries.sort(
    (a, b) =>
      a.dueMs - b.dueMs ||
      BAND_ORDER[a.band] - BAND_ORDER[b.band] ||
      a.dimensionIdx - b.dimensionIdx ||
      (a.kanaId < b.kanaId ? -1 : a.kanaId > b.kanaId ? 1 : 0),
  );

  // Spread same-kana turns only WITHIN an equal-due group, so the real due
  // order is never inverted.
  const ordered: InternalEntry[] = [];
  let i = 0;
  while (i < entries.length) {
    let j = i + 1;
    while (j < entries.length && entries[j]!.dueMs === entries[i]!.dueMs) j += 1;
    const group = entries.slice(i, j);
    ordered.push(...(group.length > 1 ? spreadKana(group) : group));
    i = j;
  }

  const dueKana = new Set(ordered.map((e) => e.kanaId));
  const ranked = ordered.slice(0, Math.max(limit, 0));
  ranked.forEach((e, index) => {
    e.rank = index;
  });
  return {
    entries: ranked.map(({ dueMs: _dueMs, dimensionIdx: _dimensionIdx, ...rest }) => {
      void _dueMs;
      void _dimensionIdx;
      return rest;
    }),
    dueCount: dueKana.size,
  };
}

/** Backwards-compatible entries-only view. */
export function buildKanaSrsQueue(cards: readonly KanaSrsCard[], now: Date, limit = 20): KanaSrsQueueEntry[] {
  return buildKanaSrsQueueWithCount(cards, now, limit).entries;
}

export type { Card };
