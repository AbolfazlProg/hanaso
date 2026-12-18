/**
 * HANASO — KANJI-SRS WORD-LEVEL SCHEDULER (owner mission 2026-12-19
 * «سیستم تطبیقی آموزش و مرور کانجی» §۶).
 *
 * THE ARCHITECTURAL LAW (the same law as the vocab/kana word-level twins):
 *   ONE kanji = ONE Review Item = ONE FSRS Card = ONE primary due date.
 *
 * The three facets (meaning-recognition / vocabulary-reading /
 * active-writing) are ASSESSMENT MODES of that one card — never independent
 * schedules. FSRS decides WHEN the kanji is reviewed; the Mode Selector
 * decides WHICH facet measures it on that occasion:
 *
 *   layer 1 — FSRS (applyKanjiSrsReview): the four Anki buttons advance the
 *     kanji's single schedule. Every rating, whatever the facet, updates the
 *     SAME card.
 *   layer 2 — Coverage + Adaptive Mode Selection (owner §۶, verbatim):
 *     «دو مرورِ مؤثر اول هر سه وجه به‌نوبت چرخش می‌کنند (امتیاز روی انتخاب
 *     وجه اثر نمی‌گذارد اما در FSRS ثبت می‌شود)؛ از بار سوم بر اساس تاریخچهٔ
 *     عملکرد همان وجه انتخاب تطبیقی انجام می‌شود».
 *
 * So — unlike the vocab twin (which may complete a facet's coverage early on
 * a strong first rating) — a kanji facet's coverage completes at exactly its
 * SECOND effective (graded) review, whatever the rating. That gives the
 * guaranteed 6-turn rotation (meaning→reading→writing→meaning→reading→
 * writing in canonical order) before the adaptive selector takes over from
 * each facet's 3rd appearance. Skip is NEVER an effective review: it writes
 * nothing here (the store re-queues the card in the session tail, same
 * facet) so coverage counts only move on graded retrievals.
 *
 * Adaptive weights (owner §۶): Again clearly raises the facet's need, Hard
 * raises it less, Good relatively lowers it, Easy lowers it more — gradual,
 * and NO facet is ever permanently excluded (the starvation guard).
 */
import { createEmptyCard, fsrs, FSRS_PARAMETERS, Rating, type Card, type Grade } from '@/modules/fsrs';
import { engineFor, type FsrsProfile } from '@/modules/kana-srs/engine';
import type { FsrsRating } from '@/modules/fsrs/integration';

/* ------------------------------------------------------------------ facets */

/**
 * The THREE assessment modes of one kanji — IN THE COVERAGE/ROTATION ORDER
 * the owner's brief defines (§۲): ۱. تشخیص معنا (glyph → meaning) ۲.
 * کاربرد واژگانی و خواندن (multiple taught words → recall each reading)
 * ۳. یادآوری نوشتن فعال (kana reading + meaning cue → produce the glyph).
 * The array order IS the canonical order; do not reorder.
 */
export const KANJI_SRS_FACETS = [
  'meaning-recognition',
  'vocabulary-reading',
  'active-writing',
] as const;

export type KanjiSrsFacet = (typeof KANJI_SRS_FACETS)[number];

/** Persian task instruction on the front (the front's ONLY guidance). */
export const KANJI_SRS_FACET_TASK_FA: Record<KanjiSrsFacet, string> = {
  'meaning-recognition': 'شکل کانجی را ببین و معنی آن را به یاد بیاور.',
  'vocabulary-reading': 'این واژه‌ها را ببین و خوانش هر یک را به یاد بیاور — خوانشی نمایش داده نمی‌شود.',
  'active-writing': 'از روی خوانش و معنی، کانجی موردنظر را در کادر بنویس.',
};

/** Persian facet labels (library / history surfaces). */
export const KANJI_SRS_FACET_LABELS_FA: Record<KanjiSrsFacet, string> = {
  'meaning-recognition': 'تشخیص معنا — از شکل کانجی به معنی',
  'vocabulary-reading': 'کاربرد واژگانی — خوانش در واژه‌های آموخته‌شده',
  'active-writing': 'نوشتن فعال — از خوانش و معنی به شکل کانجی',
};

export function isKanjiSrsFacet(value: string): value is KanjiSrsFacet {
  return (KANJI_SRS_FACETS as readonly string[]).includes(value);
}

/** The canonical mode position (the rotation order index). */
export const KANJI_SRS_FACET_INDEX: Record<KanjiSrsFacet, number> = Object.fromEntries(
  KANJI_SRS_FACETS.map((f, i) => [f, i]),
) as Record<KanjiSrsFacet, number>;

/**
 * The facets of one kanji are ALL always valid for a learner whose kanji
 * station completed — the owner's brief defines no per-facet opt-out. (The
 * resolver gates the CONTENT each facet needs — taught anchor words — and
 * degrades honestly; it never parks a facet from the schedule.)
 */
export function validKanjiSrsFacets(): KanjiSrsFacet[] {
  return [...KANJI_SRS_FACETS];
}

/* ------------------------------------------------- per-mode performance */

/** One facet's real performance bookkeeping — the same shape the vocab twin
 *  established (real graded history, no synthetic mastery), plus the kanji
 *  brief's Easy decay: an Easy rating lowers the facet's need MORE than a
 *  Good (the `easyCount` subtraction in kanjiWeaknessOf). */
export interface KanjiFacetPerf {
  /** Graded at least once — the facet's first rotation encounter happened. */
  covered: boolean;
  /** Times served inside the coverage rotation (before coverage completed). */
  coverageShown: number;
  /** Total graded encounters of this facet (rotation + adaptive). */
  timesSeen: number;
  /** Decayed counts of real weak ratings (half-life 14 days). */
  againCount: number;
  hardCount: number;
  /** Decayed count of easy ratings (half-life 14 days) — the ↓↓ weight. */
  easyCount: number;
  /** Consecutive hard ratings (resets on any non-hard). */
  hardStreak: number;
  lastRating: FsrsRating | null;
  lastReviewedAt: string | null;
  /** The last few ratings (max 5) — the improvement/persistence trend. */
  lastRatings: FsrsRating[];
}

function emptyPerf(): KanjiFacetPerf {
  return {
    covered: false,
    coverageShown: 0,
    timesSeen: 0,
    againCount: 0,
    hardCount: 0,
    easyCount: 0,
    hardStreak: 0,
    lastRating: null,
    lastReviewedAt: null,
    lastRatings: [],
  };
}

/** The decay half-life (days) of weak/easy counts — «ضعف‌های اخیر مهم‌تر». */
const WEAK_DECAY_HALF_LIFE_DAYS = 14;

/** Normalize an old persisted perf row — never invents a rating, only fills
 *  structural defaults (pre-rotation rows may lack the new counters). */
export function normalizeKanjiFacetPerf(perf: Partial<KanjiFacetPerf> | undefined): KanjiFacetPerf {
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
    easyCount: perf.easyCount ?? 0,
    hardStreak: perf.hardStreak ?? 0,
    lastRating,
    lastReviewedAt: perf.lastReviewedAt ?? null,
    lastRatings: perf.lastRatings ?? (lastRating ? [lastRating] : []),
  };
}

/* ------------------------------------------------------------------ the card */

/** One kanji's logical review item: ONE FSRS card + the per-facet
 *  bookkeeping. The three facets never carry independent schedules. */
export interface KanjiSrsCard {
  /** The stable N5 reference id ('kj-4eba', …) — never order-based. */
  kanjiId: string;
  /** The station whose completion enrolled this card (traceability). */
  enrolledStation: string | null;
  /** THE kanji-level FSRS card — the single schedule and the single due date. */
  card: Card;
  /** Per-facet performance (jsonb-persistable). */
  facetStats: Partial<Record<KanjiSrsFacet, KanjiFacetPerf>>;
  /** First-served instant per facet (ISO strings — observability). */
  introducedAt: Partial<Record<KanjiSrsFacet, string>>;
  /** 'coverage' while any facet has fewer than two effective reviews, then
   *  'adaptive'. Denormalized observability — the queue DERIVES the phase
   *  from the facet data so this can never drift into a second truth. */
  phase: 'coverage' | 'adaptive';
  enrolledAt: string;
  updatedAt: string;
  /** Resolved at read time by the store — all three facets are always valid. */
  validFacets?: readonly KanjiSrsFacet[];
}

/**
 * A facet's coverage is COMPLETE at exactly its second effective (graded)
 * review — rating-NEUTRAL (owner §۶: the first two effective reviews rotate
 * ALL facets and «امتیاز روی انتخاب وجه اثر نمی‌کند»). A skip never counts
 * (it never reaches this module's write path).
 */
export function kanjiFacetCoverageComplete(perf: KanjiFacetPerf | undefined): boolean {
  if (!perf) return false;
  return Math.max(perf.coverageShown, perf.timesSeen) >= 2;
}

/** A facet is COVERED (its first effective review happened) iff graded once. */
export function kanjiFacetCovered(card: KanjiSrsCard, facet: KanjiSrsFacet): boolean {
  return (card.facetStats[facet]?.timesSeen ?? 0) >= 1;
}

/** The card's derived phase over the facet set. */
export function derivedKanjiPhase(
  card: Pick<KanjiSrsCard, 'facetStats'>,
  facets: readonly KanjiSrsFacet[] = KANJI_SRS_FACETS,
): 'coverage' | 'adaptive' {
  if (facets.length === 0) return 'adaptive';
  for (const facet of facets) {
    if (!kanjiFacetCoverageComplete(card.facetStats[facet])) return 'coverage';
  }
  return 'adaptive';
}

/** Create the kanji's ONE review item. The FSRS card starts New (due now). */
export function createKanjiSrsCard(
  kanjiId: string,
  station: string | null,
  now: Date,
  validFacets: readonly KanjiSrsFacet[] = KANJI_SRS_FACETS,
): KanjiSrsCard {
  const card: KanjiSrsCard = {
    kanjiId,
    enrolledStation: station,
    card: createEmptyCard(now),
    facetStats: {},
    introducedAt: {},
    phase: 'coverage',
    enrolledAt: now.toISOString(),
    updatedAt: now.toISOString(),
    validFacets,
  };
  card.phase = derivedKanjiPhase(card, validFacets);
  return card;
}

/**
 * The incremental coverage migration (the vocab twin's §۵ pattern): ensure
 * every valid facet has a performance row and a first-served instant. It
 * never touches the kanji's FSRS card, never resets a due date, idempotent.
 */
export function ensureKanjiCoverageFacets(
  card: KanjiSrsCard,
  now: Date,
  validFacets: readonly KanjiSrsFacet[],
): { card: KanjiSrsCard; added: KanjiSrsFacet[] } {
  const added: KanjiSrsFacet[] = [];
  let facetStats = card.facetStats;
  let introducedAt = card.introducedAt;
  for (const facet of validFacets) {
    if (facetStats[facet]) continue;
    facetStats = { ...facetStats, [facet]: emptyPerf() };
    introducedAt = { ...introducedAt, [facet]: now.toISOString() };
    added.push(facet);
  }
  if (added.length === 0) {
    return { card: { ...card, validFacets, phase: derivedKanjiPhase(card, validFacets) }, added };
  }
  const next: KanjiSrsCard = {
    ...card,
    facetStats,
    introducedAt,
    validFacets,
    phase: derivedKanjiPhase({ facetStats }, validFacets),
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

/** A graded retrieval — the ONLY write path (the four Anki buttons land
 *  here). The rating advances the KANJI's single FSRS card and records the
 *  facet's performance. It never creates a second schedule. */
export interface KanjiSrsReviewInput {
  kanjiId: string;
  facet: KanjiSrsFacet;
  rating: FsrsRating;
  validFacets?: readonly KanjiSrsFacet[];
}

export interface KanjiSrsReviewOutcome {
  kanjiId: string;
  facet: KanjiSrsFacet;
  card: KanjiSrsCard;
  dueAfter: string;
  stateAfter: number;
}

function engine(profile?: FsrsProfile | null) {
  return profile ? engineFor(profile) : fsrs(FSRS_PARAMETERS);
}

/** Apply one graded retrieval: the kanji's FSRS card advances, the facet's
 *  performance updates with the recency decay, and the phase re-derives. */
export function applyKanjiSrsReview(
  card: KanjiSrsCard,
  input: KanjiSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): KanjiSrsReviewOutcome {
  const engineInstance = engine(profile);
  const grade = GRADE_BY_RATING[input.rating];
  const { card: nextCard } = engineInstance.next(card.card, now, grade);

  /* ——— the per-facet performance write ——— */
  const prev = normalizeKanjiFacetPerf(card.facetStats[input.facet]);
  const wasCoverageEncounter = !kanjiFacetCoverageComplete(prev);
  const daysSince =
    prev.lastReviewedAt !== null ? Math.max(0, (now.getTime() - Date.parse(prev.lastReviewedAt)) / 86_400_000) : 0;
  const decay = Math.pow(2, -daysSince / WEAK_DECAY_HALF_LIFE_DAYS);
  const perf: KanjiFacetPerf = {
    covered: true,
    coverageShown: prev.coverageShown + (wasCoverageEncounter ? 1 : 0),
    timesSeen: prev.timesSeen + 1,
    againCount: prev.againCount * decay + (input.rating === 'again' ? 1 : 0),
    hardCount: prev.hardCount * decay + (input.rating === 'hard' ? 1 : 0),
    easyCount: prev.easyCount * decay + (input.rating === 'easy' ? 1 : 0),
    hardStreak: input.rating === 'hard' ? prev.hardStreak + 1 : 0,
    lastRating: input.rating,
    lastReviewedAt: now.toISOString(),
    lastRatings: [...prev.lastRatings, input.rating].slice(-5),
  };
  const facetStats = { ...card.facetStats, [input.facet]: perf };
  const introducedAt = card.introducedAt[input.facet]
    ? card.introducedAt
    : { ...card.introducedAt, [input.facet]: now.toISOString() };
  const validFacets = input.validFacets ?? card.validFacets ?? KANJI_SRS_FACETS;

  const next: KanjiSrsCard = {
    ...card,
    card: nextCard,
    facetStats,
    introducedAt,
    validFacets,
    phase: derivedKanjiPhase({ facetStats }, validFacets),
    updatedAt: now.toISOString(),
  };
  return {
    kanjiId: input.kanjiId,
    facet: input.facet,
    card: next,
    dueAfter: nextCard.due.toISOString(),
    stateAfter: Number(nextCard.state),
  };
}

/** The real-history weakness of one graded facet — the adaptive selection's
 *  core signal (owner §۶: Again↑↑ / Hard↑ / Good↓ / Easy↓↓):
 *   - Again contributes 2.5× its decayed count (+ a 2.5-point last-rating
 *     bonus) — the clearly-bigger raise;
 *   - Hard contributes 1.5× (+ streak 1.5× + a 1-point bonus) — the smaller
 *     raise;
 *   - Good adds nothing and simply lets the counts decay (the relative ↓);
 *   - Easy adds a DECAYED SUBTRACTION (−0.75× its count) — the bigger ↓. */
export function kanjiWeaknessOf(card: KanjiSrsCard, facet: KanjiSrsFacet): number {
  const perf = card.facetStats[facet];
  if (!perf) return 0;
  const bonus = perf.lastRating === 'again' ? 2.5 : perf.lastRating === 'hard' ? 1 : 0;
  const weakness = 2.5 * perf.againCount + 1.5 * perf.hardCount + 1.5 * perf.hardStreak + bonus;
  return weakness - 0.75 * perf.easyCount;
}

/* ------------------------------------------------------- adaptive selection */

function lastReviewedMs(card: KanjiSrsCard, facet: KanjiSrsFacet): number {
  const iso = card.facetStats[facet]?.lastReviewedAt;
  return iso ? Date.parse(iso) : Number.NEGATIVE_INFINITY;
}

/** The selection need of one facet — an INTERNAL priority, never a
 *  learner-facing score: weakness + trend + exposure + recency + the
 *  starvation guard (no facet is starved forever — «هیچ وجهی برای همیشه حذف
 *  نمی‌شود»). */
export function kanjiSelectionNeed(card: KanjiSrsCard, facet: KanjiSrsFacet, now: Date = new Date()): number {
  const perf = normalizeKanjiFacetPerf(card.facetStats[facet]);
  let need = kanjiWeaknessOf(card, facet);
  const lr = perf.lastRatings;
  if (lr.length >= 2) {
    const a = lr[lr.length - 2]!;
    const b = lr[lr.length - 1]!;
    const weak = (r: FsrsRating): boolean => r === 'again' || r === 'hard';
    if (weak(a) && weak(b)) need += 1.5; // persistent weakness
    else if (weak(a) && !weak(b)) need -= 0.25; // improving — let it rest a little
  }
  const last = perf.lastReviewedAt ? Date.parse(perf.lastReviewedAt) : Number.NEGATIVE_INFINITY;
  const daysSince = Number.isFinite(last) ? Math.max(0, (now.getTime() - last) / 86_400_000) : Number.POSITIVE_INFINITY;
  if (Number.isFinite(daysSince)) need -= Math.max(0, 1 - daysSince / 2) * 0.25; // just-seen penalty
  need -= 0.2 * perf.timesSeen; // familiarity: do not over-test a known facet
  if (!Number.isFinite(daysSince) || daysSince > 21) need += 0.75; // starvation guard
  return need;
}

/** Choose ONE facet for a due adaptive occasion — from each facet's THIRD
 *  graded appearance onward (coverage already guaranteed all three twice).
 *  The rules, in order (the vocab twin's shape, kept deliberately identical
 *  so one mental model spans the two engines):
 *   1. a scheduled Learning/Relearning repeat may repeat the just-failed
 *      weak facet (the mission's Relearning exception);
 *   2. otherwise the highest-need facet wins;
 *   3. the just-served facet is not repeated immediately when another facet
 *      has a real weakness (anti-consecutive);
 *   4. a facet never wins three occasions in a row while another has any
 *      weakness — no permanent dominance;
 *   5. deterministic tie-breaks: canonical order, then the oldest assessment.
 *  Gradual by construction: the decayed counts move a facet's need smoothly,
 *  never a hard switch — and the starvation guard eventually re-serves even
 *  a perfectly-known facet. */
export function selectAdaptiveKanjiFacet(
  card: KanjiSrsCard,
  validFacets: readonly KanjiSrsFacet[],
  now: Date = new Date(),
): KanjiSrsFacet | null {
  const seen = validFacets.filter((facet) => (card.facetStats[facet]?.timesSeen ?? 0) > 0);
  const candidates = seen.length > 0 ? seen : [...validFacets];
  if (candidates.length === 0) return null;

  const lastFacet = candidates.reduce((best, facet) =>
    lastReviewedMs(card, facet) > lastReviewedMs(card, best) ? facet : best,
  );
  const lastPerf = card.facetStats[lastFacet!];
  const lastWeak = lastPerf?.lastRating === 'again' || lastPerf?.lastRating === 'hard';
  const relearning = Number(card.card.state) === 1 || Number(card.card.state) === 3;
  if (relearning && lastWeak && lastFacet) return lastFacet;

  const scored = candidates
    .map((facet) => ({
      facet,
      need: kanjiSelectionNeed(card, facet, now),
      idx: KANJI_SRS_FACET_INDEX[facet],
      last: lastReviewedMs(card, facet),
    }))
    .sort((a, b) => b.need - a.need || a.idx - b.idx || a.last - b.last || (a.facet < b.facet ? -1 : 1));
  const top = scored[0]!;

  // (3) anti-consecutive
  if (top.facet === lastFacet && scored.length > 1) {
    const alternative = scored.slice(1).find((s) => kanjiWeaknessOf(card, s.facet) > 0);
    if (alternative) return alternative.facet;
  }
  // (4) no three-in-a-row
  const recent = [...candidates]
    .sort(
      (a, b) =>
        lastReviewedMs(card, b) - lastReviewedMs(card, a) || KANJI_SRS_FACET_INDEX[a] - KANJI_SRS_FACET_INDEX[b],
    )
    .slice(0, 2);
  if (recent.length === 2 && recent.every((f) => f === top.facet)) {
    const alternative = scored.slice(1).find((s) => kanjiWeaknessOf(card, s.facet) > 0);
    if (alternative) return alternative.facet;
  }
  return top.facet;
}

/** Pick the single second-round rotation facet for a due occasion — the
 *  weakest / oldest-assessed incomplete facet goes first. */
function pickRotationSecond(card: KanjiSrsCard, facets: readonly KanjiSrsFacet[], now: Date): KanjiSrsFacet | null {
  return (
    [...facets].sort((a, b) => {
      const na = kanjiSelectionNeed(card, a, now);
      const nb = kanjiSelectionNeed(card, b, now);
      if (na !== nb) return nb - na;
      const la = lastReviewedMs(card, a);
      const lb = lastReviewedMs(card, b);
      if (la !== lb) return la - lb;
      return KANJI_SRS_FACET_INDEX[a] - KANJI_SRS_FACET_INDEX[b];
    })[0] ?? null
  );
}

/** The facet the scheduler would serve NEXT (observability for the library /
 *  UI). Pure, deterministic, never a promise. */
export function predictKanjiFacet(card: KanjiSrsCard, now: Date = new Date()): KanjiSrsFacet | null {
  const valid = card.validFacets ?? KANJI_SRS_FACETS;
  if (valid.length === 0) return null;
  const phase = derivedKanjiPhase(card, valid);
  if (phase === 'coverage') {
    const firstRound = valid.filter((f) => (card.facetStats[f]?.coverageShown ?? 0) === 0);
    if (firstRound.length > 0) return firstRound[0]!;
    const uncovered = valid.filter((f) => !kanjiFacetCoverageComplete(card.facetStats[f]));
    if (uncovered.length > 0) return pickRotationSecond(card, uncovered, now);
  }
  return selectAdaptiveKanjiFacet(card, valid, now);
}

/* ------------------------------------------------------------------ queue */

/** The session bands (the vocab twin's law): `steps` = a Learning/Relearning
 *  repeat due now; `coverage` = a first- or second-round rotation turn;
 *  `adaptive` = a due kanji measured by the Mode Selector. */
export type KanjiSrsBand = 'steps' | 'coverage' | 'adaptive';

export type KanjiSrsQueueReason = 'rotation-first' | 'rotation-second' | 'adaptive';

export interface KanjiSrsQueueEntry {
  kanjiId: string;
  facet: KanjiSrsFacet;
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** The kanji's ONE underlying FSRS Card (per-button interval previews). */
  schedule: Card;
  band: KanjiSrsBand;
  /** The entry's position in the scheduler's total order — the shared
   *  reconcile/all-queue comparator key. */
  rank: number;
  /** The facet's real-history weakness (0 outside the adaptive band). */
  weakness: number;
  /** Why this turn exists — observability and tests. */
  reason: KanjiSrsQueueReason;
}

const BAND_ORDER: Record<KanjiSrsBand, number> = { steps: 0, coverage: 1, adaptive: 2 };

/** The scheduler's TOTAL order over queue entries — [band, rank]. Exported
 *  so the pinned-session reconcile and Review All merge the SAME priority. */
export function kanjiSrsPriority(e: { band?: KanjiSrsBand; rank?: number }): number[] {
  return [e.band !== undefined ? BAND_ORDER[e.band] : 9, e.rank ?? Number.MAX_SAFE_INTEGER];
}

/** Spread consecutive same-kanji entries apart when another kanji exists in
 *  the same due-time group (rotation turns of ONE kanji never stack). */
function spreadKanji<T extends { kanjiId: string }>(entries: T[]): T[] {
  const out: T[] = [];
  let lastKanji: string | null = null;
  const pending: T[] = [];
  const emit = (e: T): void => {
    out.push(e);
    lastKanji = e.kanjiId;
  };
  for (const e of entries) {
    if (e.kanjiId === lastKanji) {
      pending.push(e);
      continue;
    }
    emit(e);
    while (pending.length > 0) emit(pending.shift()!);
  }
  while (pending.length > 0) emit(pending.shift()!);
  return out;
}

interface InternalEntry extends KanjiSrsQueueEntry {
  dueMs: number;
  facetIdx: number;
}

/**
 * The kanji-level due queue. Inputs are the user's serveable cards (the STORE
 * already applied the eligibility gate — the learner's kanji station is
 * completed). Pure: no IO.
 *
 * Bands and ordering (the rotation law):
 *  - a coverage kanji's never-graded facets → `coverage` FIRST-ROUND turns,
 *    served NOW in canonical order (the explicit exception to the FSRS due
 *    gate — the rotation must show every facet);
 *  - a coverage kanji whose first round is done → ONE SECOND-ROUND turn per
 *    due occasion for a facet with exactly one effective review, only when
 *    the kanji's FSRS card is due now (the rotation's second pass respects
 *    FSRS spacing);
 *  - an adaptive kanji due now → ONE turn with the Mode Selector's facet.
 * Due-time order is primary across bands; within the same due instant the
 * band order applies, then the canonical facet order, then the kanji id.
 */
export function buildKanjiSrsQueueWithCount(
  cards: readonly KanjiSrsCard[],
  now: Date,
  limit: number,
): { entries: KanjiSrsQueueEntry[]; dueCount: number } {
  const entries: InternalEntry[] = [];
  for (const card of cards) {
    const valid = card.validFacets ?? KANJI_SRS_FACETS;
    if (valid.length === 0) continue;
    const phase = derivedKanjiPhase(card, valid);
    const dueMs = card.card.due.getTime();
    const dueNow = dueMs <= now.getTime();
    const state = Number(card.card.state);
    const learning = state === 1 || state === 3;
    const base = {
      kanjiId: card.kanjiId,
      isFocus: false,
      state,
      schedule: card.card,
    };

    if (phase === 'coverage') {
      const uncovered = valid.filter((facet) => !kanjiFacetCoverageComplete(card.facetStats[facet]));
      const firstRound = uncovered.filter((facet) => (card.facetStats[facet]?.coverageShown ?? 0) === 0);
      for (const facet of firstRound) {
        entries.push({
          ...base,
          facet,
          dueAt: now.toISOString(),
          dueMs: now.getTime(),
          band: 'coverage',
          rank: 0,
          weakness: kanjiWeaknessOf(card, facet),
          reason: 'rotation-first',
          facetIdx: KANJI_SRS_FACET_INDEX[facet],
          isFocus: kanjiWeaknessOf(card, facet) > 0,
        });
      }
      // The rotation's SECOND pass: one incomplete facet per due occasion,
      // only when the kanji's real FSRS due arrived (a Learning step re-enters
      // the day's queue through the real `steps` band).
      const secondRound = uncovered.filter((facet) => (card.facetStats[facet]?.coverageShown ?? 0) === 1 && dueNow);
      if (secondRound.length > 0) {
        const facet = pickRotationSecond(card, secondRound, now);
        if (facet) {
          entries.push({
            ...base,
            facet,
            dueAt: card.card.due.toISOString(),
            dueMs,
            band: learning ? 'steps' : 'coverage',
            rank: 0,
            weakness: kanjiWeaknessOf(card, facet),
            reason: 'rotation-second',
            facetIdx: KANJI_SRS_FACET_INDEX[facet],
            isFocus: kanjiWeaknessOf(card, facet) > 0,
          });
        }
      }
      continue;
    }

    if (!dueNow) continue; // FSRS spacing is respected outside coverage
    const facet = selectAdaptiveKanjiFacet(card, valid, now);
    if (!facet) continue;
    entries.push({
      ...base,
      facet,
      dueAt: card.card.due.toISOString(),
      dueMs,
      band: learning ? 'steps' : 'adaptive',
      rank: 0,
      weakness: kanjiWeaknessOf(card, facet),
      reason: 'adaptive',
      facetIdx: KANJI_SRS_FACET_INDEX[facet],
      isFocus: kanjiWeaknessOf(card, facet) > 0,
    });
  }

  entries.sort(
    (a, b) =>
      a.dueMs - b.dueMs ||
      BAND_ORDER[a.band] - BAND_ORDER[b.band] ||
      a.facetIdx - b.facetIdx ||
      (a.kanjiId < b.kanjiId ? -1 : a.kanjiId > b.kanjiId ? 1 : 0),
  );

  // Spread same-kanji turns only WITHIN an equal-due group.
  const ordered: InternalEntry[] = [];
  let i = 0;
  while (i < entries.length) {
    let j = i + 1;
    while (j < entries.length && entries[j]!.dueMs === entries[i]!.dueMs) j += 1;
    const group = entries.slice(i, j);
    ordered.push(...(group.length > 1 ? spreadKanji(group) : group));
    i = j;
  }

  const dueKanji = new Set(ordered.map((e) => e.kanjiId));
  const ranked = ordered.slice(0, Math.max(limit, 0));
  ranked.forEach((e, index) => {
    e.rank = index;
  });
  return {
    entries: ranked.map(({ dueMs: _dueMs, facetIdx: _facetIdx, ...rest }) => {
      void _dueMs;
      void _facetIdx;
      return rest;
    }),
    dueCount: dueKanji.size,
  };
}

/** Backwards-compatible entries-only view. */
export function buildKanjiSrsQueue(cards: readonly KanjiSrsCard[], now: Date, limit: number): KanjiSrsQueueEntry[] {
  return buildKanjiSrsQueueWithCount(cards, now, limit).entries;
}
