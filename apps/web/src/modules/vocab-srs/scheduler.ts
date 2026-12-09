/**
 * HANASO — VOCAB-SRS ADAPTIVE SCHEDULER (owner mission 2026-12-10 §«مأموریت
 * دوم: بازطراحی Adaptive Review Scheduler», Issue #251): the two-phase
 * selection core for word review.
 *
 * Phase model (per word — derived from the data itself, so it survives prefs
 * flips and content changes):
 *  - COVERAGE: while ANY valid facet has never been graded (Card.reps = 0),
 *    the word is in its first cycle — its valid facets are served in the
 *    canonical order (recognition → listening → active-recall → contextual
 *    → writing → speaking), tier-major INTERLEAVED across words («cards of
 *    other words sit between the facets of one word», never one word's whole
 *    cycle back-to-back when other cards exist).
 *  - ADAPTIVE: once every valid facet is graded at least once, the word's
 *    remaining reviews are weakness-prioritized SELECTION among the DUE
 *    facets. FSRS stays the interval engine untouched — weakness only
 *    orders the queue built FROM real due dates.
 *
 * Queue bands (the session order):
 *  1. steps    — Learning/Relearning minute-step repeats, earliest due first
 *                (Again/Relearning honored by real Learning Steps + due_at);
 *  2. adaptive — graded facets that are due now, weakness DESC then due ASC;
 *  3. coverage — never-graded valid facets, tier-major (facet order, then
 *                due, then word) — the promised first-cycle experience.
 *  Due facets keep their real time priority (mission §۳): overdue adaptive
 *  items run before brand-new coverage; steps always run first.
 *
 * Skip is never a grade; parked facets (pref off / no audio) never enter the
 * queue; nothing here is a synthetic mastery score — every priority number
 * is derived from real review history.
 */
import { createEmptyCard, fsrs, FSRS_PARAMETERS, Rating, type Card, type Grade } from '@/modules/fsrs';
import { engineFor, type FsrsProfile } from '@/modules/kana-srs/engine';
import type { FsrsRating } from '@/modules/fsrs/integration';

/* ------------------------------------------------------------------ facets */

/**
 * The SIX review facets of one word card — IN THE COVERAGE ORDER the mission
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

/** The contextual facet's SITUATIONAL round swaps the cloze wording — the
 *  front's single task line must describe the served template, never both. */
export const VOCAB_SRS_CONTEXTUAL_SITUATIONAL_TASK_FA = 'این موقعیت را بخوان و واژهٔ مناسب را به یاد بیاور.';

/** Reading-side facet ids (writing/speaking are opt-in via the learner's
 *  settings — skip/disable is never a grade, never a penalty). */
export const VOCAB_SRS_READING_FACETS: readonly VocabSrsFacet[] = [
  'recognition',
  'listening',
  'active-recall',
  'contextual',
];

/** Facets whose card front shows the WORD ITSELF (the leak rule's exception
 *  set — mission §۴: nothing that answers the question may ride these
 *  fronts). speaking is a production exercise: the word and meaning are the
 *  PROMPT, not the answer. */
export const VOCAB_SRS_WORD_VISIBLE_FACETS: readonly VocabSrsFacet[] = ['speaking'];

export function isVocabSrsFacet(value: string): value is VocabSrsFacet {
  return (VOCAB_SRS_FACETS as readonly string[]).includes(value);
}

/** The canonical facet position (the Coverage order index). */
export const VOCAB_SRS_FACET_INDEX: Record<VocabSrsFacet, number> = Object.fromEntries(
  VOCAB_SRS_FACETS.map((f, i) => [f, i]),
) as Record<VocabSrsFacet, number>;

/** The validity gate inputs for one word's facet set — the STORE computes
 *  these (prefs + the word's own audio) and never a fake facet rides in. */
export interface VocabFacetValidityOpts {
  /** vocab_writing_prefs.enabled — the handwriting opt-in. */
  writingEnabled: boolean;
  /** vocab_writing_prefs.speaking_enabled — the speaking opt-in. */
  speakingEnabled: boolean;
  /** The word's OWN independent audio exists (DD-119 registry) — speaking's
   *  content gate; a stand-in (sentence/dialogue audio) is never enough. */
  speakingAudioAvailable: boolean;
}

/** The word's VALID facet set (mission §۱ — inactive or content-less facets
 *  are excluded from coverage and from the queue, honestly). */
export function validVocabSrsFacets(opts: VocabFacetValidityOpts): VocabSrsFacet[] {
  const facets: VocabSrsFacet[] = [...VOCAB_SRS_READING_FACETS];
  if (opts.writingEnabled) facets.push('writing');
  if (opts.speakingEnabled && opts.speakingAudioAvailable) facets.push('speaking');
  return facets;
}

/* ------------------------------------------------- per-facet performance */

/** One facet's real performance bookkeeping (mission §۲ — «ثبت عملکرد هر
 *  روش»). Every field derives from real graded retrievals — no synthetic
 *  mastery score, no percentage. */
export interface VocabFacetPerf {
  /** Graded at least once — the facet's Coverage is done. */
  covered: boolean;
  /** Times served inside the coverage cycle (before covered). */
  coverageShown: number;
  /** Decayed counts of real weak ratings (half-life 14 days — recency
   *  rules: recent weakness outweighs old, corrected weakness fades). */
  againCount: number;
  hardCount: number;
  /** Consecutive hard ratings (resets on any non-hard). */
  hardStreak: number;
  lastRating: FsrsRating | null;
  lastReviewedAt: string | null;
}

function emptyPerf(): VocabFacetPerf {
  return {
    covered: false,
    coverageShown: 0,
    againCount: 0,
    hardCount: 0,
    hardStreak: 0,
    lastRating: null,
    lastReviewedAt: null,
  };
}

/** The decay half-life (days) of weak-rating counts — «ضعف‌های اخیر مهم‌تر
 *  از ضعف‌های قدیمی و اصلاح‌شده باشند». */
const WEAK_DECAY_HALF_LIFE_DAYS = 14;

/* ------------------------------------------------------------------ the card */

/** One word's logical card: six independent FSRS schedules + the adaptive
 *  bookkeeping. */
export interface VocabSrsCard {
  /** The stable word content id (`voc-watashi`, …) — never order-based. */
  wordId: string;
  /** The station whose completion enrolled this card (traceability). */
  enrolledStation: string | null;
  /** Per-facet FSRS Card (jsonb-persistable; absent = not introduced). */
  facets: Partial<Record<VocabSrsFacet, Card>>;
  /** Introduction instant per facet (ISO strings — gradual entry/analytics). */
  introducedAt: Partial<Record<VocabSrsFacet, string>>;
  /** Facet currently flagged as the card's focus (weakness lock-in). */
  focusFacet: VocabSrsFacet | null;
  /** Consecutive weak answers keeping the focus (drains on strength). */
  focusStreak: number;
  /** ADAPTIVE-SCHEDULER: per-facet performance (mission §۲). */
  facetStats: Partial<Record<VocabSrsFacet, VocabFacetPerf>>;
  /** ADAPTIVE-SCHEDULER: 'coverage' while any valid facet is ungraded, then
   *  'adaptive'. Denormalized observability — the queue DERIVES the phase
   *  from the facet data so this can never drift into a second truth. */
  phase: 'coverage' | 'adaptive';
  enrolledAt: string;
  updatedAt: string;
}

/**
 * Coverage entry (ADAPTIVE-SCHEDULER): a word enters review with ALL its
 * valid facets materialized as empty FSRS cards (state New, due now) — the
 * first cycle experiences every method in the canonical order. The old
 * one-facet-per-strong-answer trickle is gone (the mission replaces it).
 */
export function createVocabSrsCard(
  wordId: string,
  station: string | null,
  now: Date,
  facets: readonly VocabSrsFacet[] = VOCAB_SRS_READING_FACETS,
): VocabSrsCard {
  const cards: VocabSrsCard['facets'] = {};
  const introducedAt: Partial<Record<VocabSrsFacet, string>> = {};
  for (const facet of facets) {
    cards[facet] = createEmptyCard(now);
    introducedAt[facet] = now.toISOString();
  }
  return {
    wordId,
    enrolledStation: station,
    facets: cards,
    introducedAt,
    focusFacet: null,
    focusStreak: 0,
    facetStats: {},
    phase: 'coverage',
    enrolledAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
}

/** A facet is COVERED (its first-cycle experience happened) iff it has been
 *  graded at least once — Card.reps ≥ 1. A materialized-but-never-graded
 *  facet (state New) is coverage PENDING, exactly like an absent one. */
export function facetCovered(card: VocabSrsCard, facet: VocabSrsFacet): boolean {
  const schedule = card.facets[facet];
  return schedule !== undefined && schedule.reps >= 1;
}

/** The card's derived phase over a facet set (defaults to all six — when
 *  the caller does not know the valid set, absent facets are treated as
 *  coverage-pending; the STORE always passes the real valid set). */
export function derivedPhase(
  card: VocabSrsCard,
  facets: readonly VocabSrsFacet[] = VOCAB_SRS_FACETS,
): 'coverage' | 'adaptive' {
  for (const facet of facets) {
    if (!facetCovered(card, facet)) return 'coverage';
  }
  return 'adaptive';
}

/**
 * The incremental coverage migration (mission §۵ — «فقط Facetهای معتبر و
 * هنوز پوشش‌داده‌نشده وارد بخش باقی‌مانده‌ی Coverage شوند»): materialize an
 * empty FSRS card for every VALID facet the card does not carry yet.
 * Existing schedules are NEVER touched (no reset, no due move); idempotent.
 */
export function ensureCoverageFacets(
  card: VocabSrsCard,
  now: Date,
  validFacets: readonly VocabSrsFacet[],
): { card: VocabSrsCard; added: VocabSrsFacet[] } {
  const added: VocabSrsFacet[] = [];
  let facets = card.facets;
  let introducedAt = card.introducedAt;
  for (const facet of validFacets) {
    if (facets[facet] !== undefined) continue; // already carried (covered or pending)
    facets = { ...facets, [facet]: createEmptyCard(now) };
    introducedAt = { ...introducedAt, [facet]: now.toISOString() };
    added.push(facet);
  }
  if (added.length === 0) return { card, added };
  return {
    card: { ...card, facets, introducedAt, phase: derivedPhase(card, validFacets), updatedAt: now.toISOString() },
    added,
  };
}

/* ------------------------------------------------------------------ grading */

const GRADE_BY_RATING: Record<FsrsRating, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

/** A graded retrieval — the ONLY write path (the four Anki buttons land here). */
export interface VocabSrsReviewInput {
  wordId: string;
  facet: VocabSrsFacet;
  rating: FsrsRating;
  /** The word's valid facet set for phase derivation (the store computes
   *  prefs+audio; absent = derive over the facets present on the card). */
  validFacets?: readonly VocabSrsFacet[];
}

export interface VocabSrsReviewOutcome {
  wordId: string;
  facet: VocabSrsFacet;
  card: VocabSrsCard;
  dueAfter: string;
  stateAfter: number;
  focusBefore: VocabSrsFacet | null;
  focusAfter: VocabSrsFacet | null;
}

function engine(profile?: FsrsProfile | null) {
  return profile ? engineFor(profile) : fsrs(FSRS_PARAMETERS);
}

/** Apply one graded retrieval: the facet's FSRS schedule advances (FSRS is
 *  the interval engine, untouched by selection priorities), the per-facet
 *  performance updates with the recency decay, and the phase re-derives. */
export function applyVocabSrsReview(
  card: VocabSrsCard,
  input: VocabSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): VocabSrsReviewOutcome {
  const schedule = card.facets[input.facet] ?? createEmptyCard(now);
  const engineInstance = engine(profile);
  const grade = GRADE_BY_RATING[input.rating];
  const { card: nextCard } = engineInstance.next(schedule, now, grade);
  const facets: VocabSrsCard['facets'] = { ...card.facets, [input.facet]: nextCard };
  const introducedAt = card.introducedAt[input.facet]
    ? card.introducedAt
    : { ...card.introducedAt, [input.facet]: now.toISOString() };

  /* ——— the per-facet performance write (mission §۲) ——— */
  const prev = card.facetStats[input.facet] ?? emptyPerf();
  const daysSince =
    prev.lastReviewedAt !== null ? Math.max(0, (now.getTime() - Date.parse(prev.lastReviewedAt)) / 86_400_000) : 0;
  const decay = Math.pow(2, -daysSince / WEAK_DECAY_HALF_LIFE_DAYS);
  const perf: VocabFacetPerf = {
    covered: true,
    coverageShown: prev.coverageShown,
    againCount: prev.againCount * decay + (input.rating === 'again' ? 1 : 0),
    hardCount: prev.hardCount * decay + (input.rating === 'hard' ? 1 : 0),
    hardStreak: input.rating === 'hard' ? prev.hardStreak + 1 : 0,
    lastRating: input.rating,
    lastReviewedAt: now.toISOString(),
  };
  const facetStats = { ...card.facetStats, [input.facet]: perf };

  /* ——— the focus lock (kept: a real weakness signal that also rides the
   *  queue entries for the shared reconcile/all-queue comparator) ——— */
  const focusBefore = card.focusFacet;
  let focusAfter = focusBefore;
  let focusStreak = card.focusStreak;
  const weak = input.rating === 'again' || input.rating === 'hard';
  if (weak) {
    focusAfter = input.facet;
    focusStreak = focusBefore === input.facet ? focusStreak + 1 : 1;
  } else if (focusBefore === input.facet) {
    focusStreak -= 1;
    if (focusStreak <= 0) {
      focusAfter = null;
      focusStreak = 0;
    }
  }

  const next: VocabSrsCard = {
    ...card,
    facets,
    introducedAt,
    focusFacet: focusAfter,
    focusStreak,
    facetStats,
    phase: derivedPhase({ ...card, facets }, input.validFacets ?? VOCAB_SRS_FACETS),
    updatedAt: now.toISOString(),
  };
  return {
    wordId: input.wordId,
    facet: input.facet,
    card: next,
    dueAfter: nextCard.due.toISOString(),
    stateAfter: Number(nextCard.state),
    focusBefore,
    focusAfter,
  };
}

/** The real-history weakness score of one graded facet — the ADAPTIVE
 *  selection priority (mission §۱ فاز ۲). Weak-rating counts, hard streaks
 *  and FSRS lapses only — never a synthetic total. */
export function weaknessOf(card: VocabSrsCard, facet: VocabSrsFacet): number {
  const perf = card.facetStats[facet];
  if (!perf) return 0;
  const bonus = perf.lastRating === 'again' ? 2 : perf.lastRating === 'hard' ? 1 : 0;
  const lapses = card.facets[facet]?.lapses ?? 0;
  return 2 * perf.againCount + perf.hardCount + 1.5 * perf.hardStreak + bonus + lapses;
}

/* ------------------------------------------------------------------ queue */

/** The three session bands (mission §۳ — order: due time priority first). */
export type VocabSrsBand = 'steps' | 'adaptive' | 'coverage';

export interface VocabSrsQueueEntry {
  wordId: string;
  facet: VocabSrsFacet;
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** The underlying FSRS Card (per-button interval previews). */
  schedule: Card;
  /** ADAPTIVE-SCHEDULER: the session band (steps < adaptive < coverage). */
  band: VocabSrsBand;
  /** ADAPTIVE-SCHEDULER: the entry's position in the scheduler's total
   *  order — the shared reconcile/all-queue comparator key. */
  rank: number;
  /** ADAPTIVE-SCHEDULER: the facet's real-history weakness (0 outside the
   *  adaptive band) — observability + tests. */
  weakness: number;
}

const BAND_ORDER: Record<VocabSrsBand, number> = { steps: 0, adaptive: 1, coverage: 2 };

/**
 * The scheduler's TOTAL order over queue entries — [band, position].
 * Exported so the pinned-session reconcile and Review All merge the SAME
 * priority, never a parallel one.
 */
export function vocabSrsPriority(e: { band?: VocabSrsBand; rank?: number }): number[] {
  return [e.band !== undefined ? (BAND_ORDER[e.band] ?? 9) : 9, e.rank ?? Number.MAX_SAFE_INTEGER];
}

/** Spread consecutive same-word entries apart (mission §۳: «Facetهای یک
 *  واژه بدون دلیل پشت سر هم نمایش داده نشوند» — «تا جای ممکن»): a repeat
 *  of the just-served word is deferred until a DIFFERENT word appears in
 *  the same band. Deterministic; single-word bands stay adjacent (nothing
 *  else exists to interleave — the documented, unavoidable case). */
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

/**
 * The two-phase due queue. Inputs are the user's serveable cards (the STORE
 * already parked pref-off/audio-less facets — a parked facet is never
 * served, never graded, never counted). Pure: no IO.
 */
export function buildVocabSrsQueue(cards: VocabSrsCard[], now: Date, limit: number): VocabSrsQueueEntry[] {
  const steps: (VocabSrsQueueEntry & { dueMs: number })[] = [];
  const adaptive: (VocabSrsQueueEntry & { dueMs: number; weakness: number; facetIdx: number })[] = [];
  const coverage: (VocabSrsQueueEntry & { dueMs: number; facetIdx: number })[] = [];

  for (const card of cards) {
    for (const facet of VOCAB_SRS_FACETS) {
      const schedule = card.facets[facet];
      if (!schedule) continue; // parked or never materialized — not servable
      const dueMs = schedule.due.getTime();
      if (dueMs > now.getTime()) continue; // not due — FSRS spacing respected
      const covered = facetCovered(card, facet);
      const base = {
        wordId: card.wordId,
        facet,
        dueAt: schedule.due.toISOString(),
        isFocus: card.focusFacet === facet,
        state: Number(schedule.state),
        schedule,
      };
      const learning = Number(schedule.state) === 1 || Number(schedule.state) === 3;
      if (learning) {
        // Band 1 — minute-step repeats: earliest due first (real Learning Steps).
        steps.push({ ...base, band: 'steps', rank: 0, weakness: 0, dueMs });
      } else if (covered) {
        // Band 2 — adaptive: weakness DESC then due ASC then canonical order.
        adaptive.push({
          ...base,
          band: 'adaptive',
          rank: 0,
          weakness: weaknessOf(card, facet),
          dueMs,
          facetIdx: VOCAB_SRS_FACET_INDEX[facet],
        });
      } else {
        // Band 3 — coverage: tier-major, the canonical first-cycle order.
        coverage.push({
          ...base,
          band: 'coverage',
          rank: 0,
          weakness: 0,
          dueMs,
          facetIdx: VOCAB_SRS_FACET_INDEX[facet],
        });
      }
    }
  }

  steps.sort((a, b) => a.dueMs - b.dueMs || (a.wordId < b.wordId ? -1 : a.wordId > b.wordId ? 1 : 0));
  adaptive.sort(
    (a, b) =>
      b.weakness - a.weakness ||
      a.dueMs - b.dueMs ||
      a.facetIdx - b.facetIdx ||
      (a.wordId < b.wordId ? -1 : a.wordId > b.wordId ? 1 : 0),
  );
  coverage.sort(
    (a, b) => a.facetIdx - b.facetIdx || a.dueMs - b.dueMs || (a.wordId < b.wordId ? -1 : a.wordId > b.wordId ? 1 : 0),
  );

  const orderedSteps = spreadWords(steps).map(({ dueMs, ...rest }) => {
    void dueMs;
    return rest;
  });
  const orderedAdaptive = spreadWords(adaptive).map(({ dueMs, facetIdx, ...rest }) => {
    void dueMs;
    void facetIdx;
    return rest;
  });
  const orderedCoverage = spreadWords(coverage).map(({ dueMs, facetIdx, ...rest }) => {
    void dueMs;
    void facetIdx;
    return rest;
  });

  // The scheduler's total order: rank = position (bands concatenated).
  const ordered: VocabSrsQueueEntry[] = [...orderedSteps, ...orderedAdaptive, ...orderedCoverage];
  ordered.forEach((e, i) => {
    e.rank = i;
  });
  return ordered.slice(0, Math.min(limit, 50));
}
