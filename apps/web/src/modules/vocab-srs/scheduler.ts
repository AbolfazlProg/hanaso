/**
 * HANASO — VOCAB-SRS WORD-LEVEL SRS (owner mission 2026-12-11
 * «مأموریت دوم: بازطراحی Word-Level SRS با Coverage و Adaptive Mode Selection»).
 *
 * THE ARCHITECTURAL LAW (mission §۱ — unchangeable):
 *   ONE word = ONE Review Item = ONE FSRS Card = ONE primary due date.
 *
 * The six review methods (recognition / listening / active-recall /
 * contextual / writing / speaking) are NOT independent cards and do NOT own
 * FSRS schedules. They are the ASSESSMENT MODES of that one card. FSRS decides
 * WHEN the word is reviewed; the Mode Selector decides WHICH method measures
 * it on that occasion. The two systems are deliberately separate:
 *
 *   layer 1 — FSRS (this file's applyVocabSrsReview): the four Anki buttons
 *             advance the word's single schedule. Every rating, whatever the
 *             mode, updates the SAME card.
 *   layer 2 — Coverage + Adaptive Mode Selection: the first cycle experiences
 *             every valid method in the canonical order; afterwards the mode
 *             with the real weakness history is selected more often.
 *
 * Coverage never creates cards and never inflates the due count: a word with
 * six uncovered methods is still ONE review item (the queue carries six
 * assessment turns for it, and the counter counts the word once).
 */
import { createEmptyCard, fsrs, FSRS_PARAMETERS, Rating, type Card, type Grade } from '@/modules/fsrs';
import { engineFor, type FsrsProfile } from '@/modules/kana-srs/engine';
import type { FsrsRating } from '@/modules/fsrs/integration';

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
 *  set — mission §۴: nothing that answers the question may ride these
 *  fronts). speaking is a production exercise: the word and meaning are the
 *  PROMPT, not the answer. */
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

/** The word's VALID mode set (mission §۱ — inactive or content-less modes
 *  are excluded from coverage and from the queue, honestly). */
export function validVocabSrsFacets(opts: VocabFacetValidityOpts): VocabSrsFacet[] {
  const facets: VocabSrsFacet[] = [...VOCAB_SRS_READING_FACETS];
  if (opts.writingEnabled) facets.push('writing');
  if (opts.speakingEnabled && opts.speakingAudioAvailable) facets.push('speaking');
  return facets;
}

/* ------------------------------------------------- per-mode performance */

/** One mode's real performance bookkeeping (mission §۲ — «ثبت عملکرد هر
 *  روش»). Every field derives from real graded retrievals — no synthetic
 *  mastery score, no percentage, nothing shown to the learner as a score. */
export interface VocabFacetPerf {
  /** Graded at least once — the mode's first Coverage encounter happened. */
  covered: boolean;
  /** Times served inside the coverage cycle (before coverage completed). */
  coverageShown: number;
  /** Total graded encounters of this mode (coverage + adaptive). */
  timesSeen: number;
  /** Decayed counts of real weak ratings (half-life 14 days — recency
   *  rules: recent weakness outweighs old, corrected weakness fades). */
  againCount: number;
  hardCount: number;
  /** Consecutive hard ratings (resets on any non-hard). */
  hardStreak: number;
  lastRating: FsrsRating | null;
  lastReviewedAt: string | null;
  /** The last few ratings (max 5) — the improvement/persistence trend. */
  lastRatings: FsrsRating[];
}

function emptyPerf(): VocabFacetPerf {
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

/** The decay half-life (days) of weak-rating counts — «ضعف‌های اخیر مهم‌تر
 *  از ضعف‌های قدیمی و اصلاح‌شده باشند». */
const WEAK_DECAY_HALF_LIFE_DAYS = 14;

/** Normalize an old persisted perf row (pre-word-level rows may lack the
 *  new counters) — never invents a rating, only fills structural defaults. */
export function normalizeFacetPerf(perf: Partial<VocabFacetPerf> | undefined): VocabFacetPerf {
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
 *  encounter — never more (mission §۳: «هیچ روشی بی‌دلیل بیشتر از دو
 *  مواجهه‌ی اولیه اجباری نباشد»). */
export function facetCoverageComplete(perf: VocabFacetPerf | undefined): boolean {
  if (!perf) return false;
  const shown = Math.max(perf.coverageShown, perf.timesSeen);
  if (shown <= 0) return false;
  if (shown >= 2) return true;
  return perf.lastRating === 'good' || perf.lastRating === 'easy';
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
  if (facets.length === 0) return 'adaptive'; // nothing valid → nothing to cover
  for (const facet of facets) {
    if (!facetCoverageComplete(card.facetStats[facet])) return 'coverage';
  }
  return 'adaptive';
}

/** Create the word's ONE review item. The FSRS card starts New (due now);
 *  the mode set is carried for the queue/coverage derivation. */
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
 * The incremental coverage migration (mission §۵): ensure every VALID mode
 * has a performance row and a first-served instant. It never touches the
 * word's FSRS card, never resets a due date, and is idempotent. A mode that
 * already carries a perf row (covered or pending) is never re-added.
 */
export function ensureCoverageFacets(
  card: VocabSrsCard,
  now: Date,
  validFacets: readonly VocabSrsFacet[],
): { card: VocabSrsCard; added: VocabSrsFacet[] } {
  const added: VocabSrsFacet[] = [];
  let facetStats = card.facetStats;
  let introducedAt = card.introducedAt;
  for (const facet of validFacets) {
    if (facetStats[facet]) continue;
    facetStats = { ...facetStats, [facet]: emptyPerf() };
    introducedAt = { ...introducedAt, [facet]: now.toISOString() };
    added.push(facet);
  }
  if (added.length === 0) {
    return { card: { ...card, validFacets, phase: derivedPhase(card, validFacets) }, added };
  }
  const next: VocabSrsCard = {
    ...card,
    facetStats,
    introducedAt,
    validFacets,
    phase: derivedPhase({ facetStats }, validFacets),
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

function engine(profile?: FsrsProfile | null) {
  return profile ? engineFor(profile) : fsrs(FSRS_PARAMETERS);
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
  const engineInstance = engine(profile);
  const grade = GRADE_BY_RATING[input.rating];
  const { card: nextCard } = engineInstance.next(card.card, now, grade);

  /* ——— the per-mode performance write (mission §۲) ——— */
  const prev = normalizeFacetPerf(card.facetStats[input.facet]);
  const wasCoverageEncounter = !facetCoverageComplete(prev);
  const daysSince =
    prev.lastReviewedAt !== null ? Math.max(0, (now.getTime() - Date.parse(prev.lastReviewedAt)) / 86_400_000) : 0;
  const decay = Math.pow(2, -daysSince / WEAK_DECAY_HALF_LIFE_DAYS);
  const perf: VocabFacetPerf = {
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
  const facetStats = { ...card.facetStats, [input.facet]: perf };
  const introducedAt = card.introducedAt[input.facet]
    ? card.introducedAt
    : { ...card.introducedAt, [input.facet]: now.toISOString() };
  const validFacets = input.validFacets ?? card.validFacets ?? VOCAB_SRS_FACETS;

  const next: VocabSrsCard = {
    ...card,
    card: nextCard,
    facetStats,
    introducedAt,
    validFacets,
    phase: derivedPhase({ facetStats }, validFacets),
    updatedAt: now.toISOString(),
  };
  return {
    wordId: input.wordId,
    facet: input.facet,
    card: next,
    dueAfter: nextCard.due.toISOString(),
    stateAfter: Number(nextCard.state),
  };
}

/** The real-history weakness of one graded mode — the adaptive selection's
 *  core signal. Weak-rating counts, hard streaks and the last rating only —
 *  never a synthetic total. */
export function weaknessOf(card: VocabSrsCard, facet: VocabSrsFacet): number {
  const perf = card.facetStats[facet];
  if (!perf) return 0;
  const bonus = perf.lastRating === 'again' ? 2 : perf.lastRating === 'hard' ? 1 : 0;
  return 2 * perf.againCount + 1.5 * perf.hardCount + 1.5 * perf.hardStreak + bonus;
}

/* ------------------------------------------------------- adaptive selection */

function lastReviewedMs(card: VocabSrsCard, facet: VocabSrsFacet): number {
  const iso = card.facetStats[facet]?.lastReviewedAt;
  return iso ? Date.parse(iso) : Number.NEGATIVE_INFINITY;
}

/** The selection need of one mode — an INTERNAL priority, never a learner-
 *  facing score. It combines the real weakness, the recent trend, the mode's
 *  exposure (familiarity), the recency of its last assessment, and a
 *  starvation guard so no valid mode is starved forever. */
export function selectionNeed(card: VocabSrsCard, facet: VocabSrsFacet, now: Date = new Date()): number {
  const perf = normalizeFacetPerf(card.facetStats[facet]);
  let need = weaknessOf(card, facet);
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

/** Choose ONE mode for a due adaptive occasion (mission §۳ فاز دوم). The
 *  rules, in order:
 *   1. a scheduled Learning/Relearning repeat may repeat the just-failed
 *      weak mode (the mission's explicit Relearning exception);
 *   2. otherwise the highest-need mode wins;
 *   3. the just-served mode is not repeated immediately when another mode has
 *      a real weakness (anti-consecutive);
 *   4. a mode never wins three occasions in a row while another mode has any
 *      need — no permanent dominance;
 *   5. deterministic tie-breaks: canonical order, then the oldest assessment.
 *  Strength is never re-tested without a reason: a strong mode's need is
 *  negative, so it only rises when every weak mode has decayed. */
export function selectAdaptiveFacet(
  card: VocabSrsCard,
  validFacets: readonly VocabSrsFacet[],
  now: Date = new Date(),
): VocabSrsFacet | null {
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
      need: selectionNeed(card, facet, now),
      idx: VOCAB_SRS_FACET_INDEX[facet],
      last: lastReviewedMs(card, facet),
    }))
    .sort((a, b) => b.need - a.need || a.idx - b.idx || a.last - b.last || (a.facet < b.facet ? -1 : 1));
  const top = scored[0]!;

  // (3) anti-consecutive: if the winner is the just-served mode and another
  // mode has a real weakness, give that mode the turn.
  if (top.facet === lastFacet && scored.length > 1) {
    const alternative = scored.slice(1).find((s) => weaknessOf(card, s.facet) > 0);
    if (alternative) return alternative.facet;
  }
  // (4) no three-in-a-row: the two most recent modes both being the winner
  // means the winner has already repeated once — rotate to a real need.
  const recent = [...candidates]
    .sort(
      (a, b) =>
        lastReviewedMs(card, b) - lastReviewedMs(card, a) || VOCAB_SRS_FACET_INDEX[a] - VOCAB_SRS_FACET_INDEX[b],
    )
    .slice(0, 2);
  if (recent.length === 2 && recent.every((f) => f === top.facet)) {
    const alternative = scored.slice(1).find((s) => weaknessOf(card, s.facet) > 0);
    if (alternative) return alternative.facet;
  }
  return top.facet;
}

/** Pick the single second-round coverage mode for a due occasion. The
 *  weakest / oldest-assessed incomplete mode goes first. */
function pickCoverageSecond(card: VocabSrsCard, facets: readonly VocabSrsFacet[], now: Date): VocabSrsFacet | null {
  return (
    [...facets].sort((a, b) => {
      const na = selectionNeed(card, a, now);
      const nb = selectionNeed(card, b, now);
      if (na !== nb) return nb - na;
      const la = lastReviewedMs(card, a);
      const lb = lastReviewedMs(card, b);
      if (la !== lb) return la - lb;
      return VOCAB_SRS_FACET_INDEX[a] - VOCAB_SRS_FACET_INDEX[b];
    })[0] ?? null
  );
}

/** The mode the scheduler would serve NEXT for this word (observability for
 *  the library / UI). Pure, deterministic, never a promise. */
export function predictNextFacet(card: VocabSrsCard, now: Date = new Date()): VocabSrsFacet | null {
  const valid = card.validFacets ?? VOCAB_SRS_FACETS;
  if (valid.length === 0) return null;
  const phase = derivedPhase(card, valid);
  if (phase === 'coverage') {
    const firstRound = valid.filter((f) => (card.facetStats[f]?.coverageShown ?? 0) === 0);
    if (firstRound.length > 0) return firstRound[0]!;
    const uncovered = valid.filter((f) => !facetCoverageComplete(card.facetStats[f]));
    if (uncovered.length > 0) return pickCoverageSecond(card, uncovered, now);
  }
  return selectAdaptiveFacet(card, valid, now);
}

/* ------------------------------------------------------------------ queue */

/** The session bands. `steps` = a word-level Learning/Relearning repeat that
 *  is due now; `coverage` = a first- or second-round coverage encounter;
 *  `adaptive` = a due word measured by the Mode Selector. */
export type VocabSrsBand = 'steps' | 'coverage' | 'adaptive';

export type VocabSrsQueueReason = 'coverage-first' | 'coverage-second' | 'adaptive';

export interface VocabSrsQueueEntry {
  wordId: string;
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
}

const BAND_ORDER: Record<VocabSrsBand, number> = { steps: 0, coverage: 1, adaptive: 2 };

/** The scheduler's TOTAL order over queue entries — [band, rank]. Exported so
 *  the pinned-session reconcile and Review All merge the SAME priority. */
export function vocabSrsPriority(e: { band?: VocabSrsBand; rank?: number }): number[] {
  return [e.band !== undefined ? BAND_ORDER[e.band] : 9, e.rank ?? Number.MAX_SAFE_INTEGER];
}

/** Spread consecutive same-word entries apart when another word exists in
 *  the same due-time group (mission §۳: «Facetهای یک واژه بدون دلیل پشت سر
 *  هم نمایش داده نشوند»). Deterministic; a single-word group stays
 *  adjacent (nothing else exists to interleave — the documented case). */
function spreadWords<T extends { wordId: string }>(entries: T[]): T[] {
  const out: T[] = [];
  let lastWord: string | null = null;
  const pending: T[] = [];
  const emit = (e: T): void => {
    out.push(e);
    lastWord = e.wordId;
  };
  for (const e of entries) {
    if (e.wordId === lastWord) {
      pending.push(e);
      continue;
    }
    emit(e);
    while (pending.length > 0) emit(pending.shift()!);
  }
  while (pending.length > 0) emit(pending.shift()!);
  return out;
}

interface InternalEntry extends VocabSrsQueueEntry {
  dueMs: number;
  facetIdx: number;
}

/**
 * The word-level due queue. Inputs are the user's serveable cards (the STORE
 * already resolved each card's valid mode set from prefs + the word's own
 * audio). Pure: no IO.
 *
 * Bands and ordering:
 *  - a Learning/Relearning word due now → `steps` (the real minute step);
 *  - a coverage word's never-graded modes → `coverage` first-round turns,
 *    served NOW in the canonical tier-major order (the initial assessment
 *    cycle is the one explicit exception to the FSRS due gate);
 *  - a coverage word whose first round is complete → ONE second-round turn
 *    for an incomplete mode, only when the word's FSRS card is due now;
 *  - an adaptive word due now → ONE turn with the Mode Selector's mode.
 * Due-time order is primary across bands (an overdue adaptive word runs
 * before a brand-new coverage turn); within the same due instant the band
 * order applies, then the canonical mode order, then the word id. Same-word
 * turns are spread within an equal-due group when another word exists.
 */
export function buildVocabSrsQueueWithCount(
  cards: readonly VocabSrsCard[],
  now: Date,
  limit: number,
): { entries: VocabSrsQueueEntry[]; dueCount: number } {
  const entries: InternalEntry[] = [];
  for (const card of cards) {
    const valid = card.validFacets ?? VOCAB_SRS_FACETS;
    if (valid.length === 0) continue;
    const phase = derivedPhase(card, valid);
    const dueMs = card.card.due.getTime();
    const dueNow = dueMs <= now.getTime();
    const state = Number(card.card.state);
    const learning = state === 1 || state === 3;
    const base = {
      wordId: card.wordId,
      isFocus: false,
      state,
      schedule: card.card,
    };

    if (phase === 'coverage') {
      const uncovered = valid.filter((facet) => !facetCoverageComplete(card.facetStats[facet]));
      const firstRound = uncovered.filter((facet) => (card.facetStats[facet]?.coverageShown ?? 0) === 0);
      for (const facet of firstRound) {
        entries.push({
          ...base,
          facet,
          dueAt: now.toISOString(),
          dueMs: now.getTime(),
          band: 'coverage',
          rank: 0,
          weakness: weaknessOf(card, facet),
          reason: 'coverage-first',
          facetIdx: VOCAB_SRS_FACET_INDEX[facet],
          isFocus: weaknessOf(card, facet) > 0,
        });
      }
      // A real Learning/Relearning step (first encounter Again/Hard) re-enters
      // the day's queue as soon as its FSRS due arrives — the mission's
      // explicit exception. ONE step per due occasion, never all at once.
      const stepCandidates = uncovered.filter(
        (facet) =>
          (card.facetStats[facet]?.coverageShown ?? 0) >= 1 &&
          (card.facetStats[facet]?.lastRating === 'again' || card.facetStats[facet]?.lastRating === 'hard') &&
          dueNow,
      );
      if (stepCandidates.length > 0) {
        const facet = pickCoverageSecond(card, stepCandidates, now);
        if (facet) {
          entries.push({
            ...base,
            facet,
            dueAt: card.card.due.toISOString(),
            dueMs,
            band: learning ? 'steps' : 'coverage',
            rank: 0,
            weakness: weaknessOf(card, facet),
            reason: 'coverage-second',
            facetIdx: VOCAB_SRS_FACET_INDEX[facet],
            isFocus: weaknessOf(card, facet) > 0,
          });
        }
      }
      continue;
    }

    if (!dueNow) continue; // FSRS spacing is respected outside coverage
    const facet = selectAdaptiveFacet(card, valid, now);
    if (!facet) continue;
    entries.push({
      ...base,
      facet,
      dueAt: card.card.due.toISOString(),
      dueMs,
      band: learning ? 'steps' : 'adaptive',
      rank: 0,
      weakness: weaknessOf(card, facet),
      reason: 'adaptive',
      facetIdx: VOCAB_SRS_FACET_INDEX[facet],
      isFocus: weaknessOf(card, facet) > 0,
    });
  }

  entries.sort(
    (a, b) =>
      a.dueMs - b.dueMs ||
      BAND_ORDER[a.band] - BAND_ORDER[b.band] ||
      a.facetIdx - b.facetIdx ||
      (a.wordId < b.wordId ? -1 : a.wordId > b.wordId ? 1 : 0),
  );

  // Spread same-word turns only WITHIN an equal-due group, so the real due
  // order is never inverted.
  const ordered: InternalEntry[] = [];
  let i = 0;
  while (i < entries.length) {
    let j = i + 1;
    while (j < entries.length && entries[j]!.dueMs === entries[i]!.dueMs) j += 1;
    const group = entries.slice(i, j);
    ordered.push(...(group.length > 1 ? spreadWords(group) : group));
    i = j;
  }

  const dueWords = new Set(ordered.map((e) => e.wordId));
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
    dueCount: dueWords.size,
  };
}

/** Backwards-compatible entries-only view. */
export function buildVocabSrsQueue(cards: readonly VocabSrsCard[], now: Date, limit: number): VocabSrsQueueEntry[] {
  return buildVocabSrsQueueWithCount(cards, now, limit).entries;
}
