/**
 * HANASO — VOCAB-SRS (2026-12-07): the per-facet FSRS scheduler core for words.
 *
 * The exact KANA-SRS pattern (modules/kana-srs/scheduler.ts) carried to
 * vocabulary: ONE logical card per word with INDEPENDENT per-facet FSRS
 * schedules (Visual Recognition / Listening / Active Recall / Contextual
 * Recall / Handwriting), the same pinned ts-fsrs v6 engine, the same Card
 * jsonb shape. Pure scheduling math — no IO (the store owns persistence).
 */
import { createEmptyCard, fsrs, FSRS_PARAMETERS, Rating, type Card, type Grade } from '@/modules/fsrs';
import { engineFor, type FsrsProfile } from '@/modules/kana-srs/engine';
import type { FsrsRating } from '@/modules/fsrs/integration';

/* ------------------------------------------------------------------ facets */

/**
 * The SIX review facets of one word card (owner mission 2026-12-08 §۴ — the
 * kana engine's surfaces carried to words: visual recognition / listening /
 * active recall / contextual recall / handwriting / speaking). speaking and
 * writing are OPTIONAL (prefs-gated; speaking additionally requires a
 * real independent word audio — never a stand-in).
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
  'active-recall': 'یادآوری فعال — از معنا به واژه',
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
export const VOCAB_SRS_CONTEXTUAL_SITUATIONAL_TASK_FA =
  'این موقعیت را بخوان و واژهٔ مناسب را به یاد بیاور.';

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

/* ------------------------------------------------------------------ the card */

/** One word's logical card: five independent FSRS schedules. */
export interface VocabSrsCard {
  /** The stable word content id (`voc-watashi`, …) — never order-based. */
  wordId: string;
  /** The station whose completion enrolled this card (traceability). */
  enrolledStation: string | null;
  /** Per-facet FSRS Card (jsonb-persistable; absent = not yet introduced). */
  facets: Partial<Record<VocabSrsFacet, Card>>;
  /** Introduction instant per facet (ISO strings — gradual entry/analytics). */
  introducedAt: Partial<Record<VocabSrsFacet, string>>;
  /** Facet currently flagged as the card's focus (weakness lock-in). */
  focusFacet: VocabSrsFacet | null;
  /** Consecutive weak answers keeping the focus (drains on strength). */
  focusStreak: number;
  enrolledAt: string;
  updatedAt: string;
}

export function createVocabSrsCard(wordId: string, station: string | null, now: Date): VocabSrsCard {
  // Gradual entry (mission §7: «فاست‌های مرورنشده به‌تدریج وارد چرخه شوند»):
  // recognition enters first; the others join as recognition stabilizes —
  // the same policy the kana scheduler runs, one facet per strong answer.
  return {
    wordId,
    enrolledStation: station,
    facets: { recognition: createEmptyCard(now) },
    introducedAt: { recognition: now.toISOString() },
    focusFacet: null,
    focusStreak: 0,
    enrolledAt: now.toISOString(),
    updatedAt: now.toISOString(),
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

/** Apply one graded retrieval to a facet's schedule (focus rules = kana §3). */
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

  const updated: VocabSrsCard = {
    ...card,
    facets,
    introducedAt,
    focusFacet: focusAfter,
    focusStreak,
    updatedAt: now.toISOString(),
  };
  return {
    wordId: input.wordId,
    facet: input.facet,
    card: updated,
    dueAfter: nextCard.due.toISOString(),
    stateAfter: Number(nextCard.state),
    focusBefore,
    focusAfter,
  };
}

/* ------------------------------------------------------------------ queue */

export interface VocabSrsQueueEntry {
  wordId: string;
  facet: VocabSrsFacet;
  dueAt: string;
  isFocus: boolean;
  state: number;
  schedule: Card;
}

/** The due queue (focus first within the same due instant — kana §3 rules). */
export function buildVocabSrsQueue(cards: VocabSrsCard[], now: Date, limit: number): VocabSrsQueueEntry[] {
  const entries: (VocabSrsQueueEntry & { dueMs: number })[] = [];
  for (const card of cards) {
    for (const facet of VOCAB_SRS_FACETS) {
      const schedule = card.facets[facet];
      if (!schedule) continue;
      const dueMs = schedule.due.getTime();
      if (dueMs > now.getTime()) continue;
      entries.push({
        wordId: card.wordId,
        facet,
        dueAt: schedule.due.toISOString(),
        isFocus: card.focusFacet === facet,
        state: Number(schedule.state),
        schedule,
        dueMs,
      });
    }
  }
  entries.sort((a, b) => a.dueMs - b.dueMs || Number(b.isFocus) - Number(a.isFocus));
  return entries.slice(0, Math.min(limit, 50)).map(({ dueMs, ...rest }) => {
    void dueMs;
    return rest;
  });
}

/* -------------------------------------------------- gradual introduction */

/**
 * The gradual-introduction policy (mission §7 — the kana rule carried over):
 * recognition first; once it is in Review state, listening joins; then
 * active-recall; contextual; writing last (and only when writing is enabled —
 * the store filters that before calling). ONE new facet per submit keeps the
 * cycle gradual.
 */
export function introducePendingFacets(
  card: VocabSrsCard,
  now: Date = new Date(),
  opts: { speakingAllowed?: boolean } = {},
): { card: VocabSrsCard; introduced: VocabSrsFacet[] } {
  const order: VocabSrsFacet[] = ['listening', 'active-recall', 'contextual', 'writing', 'speaking'];
  const introduced: VocabSrsFacet[] = [];
  let facets = card.facets;
  let introAt = card.introducedAt;
  const rec = facets.recognition;
  const stable = (c: Card | undefined) => c !== undefined && Number(c.state) >= 2; // Review/Relearning
  const prior = (facet: VocabSrsFacet): boolean => {
    switch (facet) {
      case 'listening':
        return stable(facets.recognition);
      case 'active-recall':
        return stable(facets.recognition) && stable(facets.listening);
      case 'contextual':
        return stable(facets.recognition) && stable(facets.listening) && stable(facets['active-recall']);
      case 'writing':
        return (
          stable(facets.recognition) &&
          stable(facets.listening) &&
          stable(facets['active-recall']) &&
          stable(facets.contextual)
        );
      case 'speaking':
        // speaking rides the READING chain (writing is an independent opt-in —
        // a learner who disabled handwriting still earns the speaking facet)
        return (
          stable(facets.recognition) &&
          stable(facets.listening) &&
          stable(facets['active-recall']) &&
          stable(facets.contextual)
        );
    }
    return false; // unreachable in practice; satisfies the boolean return type
  };
  let budget = 1; // one facet per strong answer — the gradual entry, never a flood
  for (const facet of order) {
    if (facets[facet]) continue;
    if (budget <= 0) break;
    if (facet === 'speaking' && opts.speakingAllowed !== true) continue; // prefs/audio gate — never a fake facet
    if (!prior(facet) || !rec) continue;
    facets = { ...facets, [facet]: createEmptyCard(now) };
    introAt = { ...introAt, [facet]: now.toISOString() };
    introduced.push(facet);
    budget -= 1;
  }
  if (introduced.length === 0) return { card, introduced };
  return {
    card: { ...card, facets, introducedAt: introAt, updatedAt: now.toISOString() },
    introduced,
  };
}
