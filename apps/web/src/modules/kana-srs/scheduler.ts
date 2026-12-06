/**
 * HANASO — KANA-SRS (2026-12-05): the per-dimension FSRS scheduler core.
 *
 * The old kana review path was one flat card per character — one grade moved
 * one date, and the "when/what for" question had a single answer. The new
 * system gives every character ONE logical card with INDEPENDENT per-dimension
 * FSRS schedules (Recognition / Listening / Writing / Speaking), exactly the
 * ts-fsrs `Card` shape the live engine already persists — one engine, four
 * schedules, one review log.
 *
 * This module is the pure scheduling math (no IO — the store layer owns
 * persistence). It re-uses the pinned ts-fsrs v6 wrapper (`../fsrs/index.ts`)
 * so both systems stay on the same parameters and the same `Card` jsonb shape.
 */
import { createEmptyCard, fsrs, FSRS_PARAMETERS, Rating, type Card, type Grade, type ReviewLog } from '@/modules/fsrs';
import { engineFor, type FsrsProfile } from './engine';
import type { FsrsRating } from '@/modules/fsrs/integration';

/* ------------------------------------------------------------------ dimensions */

/** The four review dimensions of one kana card (mission §2 — nothing more). */
export const KANA_SRS_DIMENSIONS = ['recognition', 'listening', 'writing', 'speaking'] as const;

export type KanaSrsDimension = (typeof KANA_SRS_DIMENSIONS)[number];

export const KANA_SRS_DIMENSION_LABELS_FA: Record<KanaSrsDimension, string> = {
  recognition: 'تشخیص — شکل → صدا',
  listening: 'شنیداری — صدا → شکل',
  writing: 'نوشتن — صدا → شکل صحیح با ترتیب ضربه‌ها',
  speaking: 'گفتاری — تلفظ و خودارزیابی',
};

/** Persian label shown on the front (the task the learner is asked to do). */
export const KANA_SRS_DIMENSION_TASK_FA: Record<KanaSrsDimension, string> = {
  recognition: 'این نویسه را ببین و صدایش را به یاد بیاور.',
  listening: 'صدا را گوش کن و نویسه‌اش را به یاد بیاور.',
  writing: 'صدای این مورا را بخوان و نویسه را با ترتیب درست ضربه‌ها بنویس.',
  speaking: 'این نویسه را بلند تلفظ کن، ضبط و خودت قضاوت کن.',
};

/**
 * Dimensions with independent schedules. ALL four are independent (mission:
 * "وضعیت هر بُعد برای هر نویسه مستقل نگهداری شود") — a weak listener can be
 * a strong recognizer on the same character.
 */
export function isKanaSrsDimension(value: string): value is KanaSrsDimension {
  return (KANA_SRS_DIMENSIONS as readonly string[]).includes(value);
}

/* ------------------------------------------------------------------ the card */

/** One character's logical card: four independent FSRS schedules. */
export interface KanaSrsCard {
  /** The kana registry id (`hira-a`, `kata-ka`, …) — the stable content id. */
  kanaId: string;
  /** The station whose completion created this card (traceability). */
  enrolledStation: string | null;
  /** Per-dimension FSRS Card (jsonb-persistable; absent = not yet introduced). */
  dimensions: Partial<Record<KanaSrsDimension, Card>>;
  /** When each dimension entered the cycle (first introduction time). */
  introducedAt: Partial<Record<KanaSrsDimension, string>>;
  /** Dimension currently flagged as the card's focus (weakness lock-in). */
  focusDimension: KanaSrsDimension | null;
  /** How many consecutive weak answers keep the focus (drains on strength). */
  focusStreak: number;
  enrolledAt: string;
  updatedAt: string;
}

export function createKanaSrsCard(kanaId: string, station: string | null, now: Date): KanaSrsCard {
  return {
    kanaId,
    enrolledStation: station,
    dimensions: { recognition: createEmptyCard(now) },
    introducedAt: { recognition: now.toISOString() },
    focusDimension: null,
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
export interface KanaSrsReviewInput {
  kanaId: string;
  dimension: KanaSrsDimension;
  rating: FsrsRating;
}

export interface KanaSrsReviewOutcome {
  kanaId: string;
  dimension: KanaSrsDimension;
  /** The updated card (dimensions[dimension] holds the new schedule). */
  card: KanaSrsCard;
  dueAfter: string;
  stateAfter: number;
  /** Focus transitions (the scheduler's weak-point lock-in decisions). */
  focusBefore: KanaSrsDimension | null;
  focusAfter: KanaSrsDimension | null;
}

function engine(profile?: FsrsProfile | null) {
  // V9: a per-user profile (desired retention / optimized weights) builds
  // its own engine; the default path is byte-identical to the old global.
  return profile ? engineFor(profile) : fsrs(FSRS_PARAMETERS);
}

/**
 * Apply one graded retrieval to a dimension's schedule.
 *
 * Focus rules (mission §3 — the smart scheduler):
 *  - `again`/`hard` on a dimension makes it the card's FOCUS (the weakness is
 *    not abandoned until it stabilizes);
 *  - `good`/`easy` on the focus drains the streak — after two strong answers
 *    the focus releases;
 *  - the focus dimension keeps its own queue priority until released.
 */
export function applyKanaSrsReview(
  card: KanaSrsCard,
  input: KanaSrsReviewInput,
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): KanaSrsReviewOutcome {
  const schedule = card.dimensions[input.dimension] ?? createEmptyCard(now);
  const engineInstance = engine(profile);
  const grade = GRADE_BY_RATING[input.rating];
  const { card: nextCard, log } = engineInstance.next(schedule, now, grade);
  void log; // the revlog row persists the log fields (store layer)
  const dims: KanaSrsCard['dimensions'] = { ...card.dimensions, [input.dimension]: nextCard };
  const introducedAt = card.introducedAt[input.dimension]
    ? card.introducedAt
    : { ...card.introducedAt, [input.dimension]: now.toISOString() };

  const focusBefore = card.focusDimension;
  let focusAfter = focusBefore;
  let focusStreak = card.focusStreak;
  const weak = input.rating === 'again' || input.rating === 'hard';
  if (weak) {
    // A weak answer on ANY dimension re-locks the focus to THAT dimension.
    focusAfter = input.dimension;
    focusStreak = focusBefore === input.dimension ? focusStreak + 1 : 1;
  } else if (focusBefore === input.dimension) {
    // Strong answers on the focus itself drain the lock (two to release).
    focusStreak -= 1;
    if (focusStreak <= 0) {
      focusAfter = null;
      focusStreak = 0;
    }
  }

  const updated: KanaSrsCard = {
    ...card,
    dimensions: dims,
    introducedAt,
    focusDimension: focusAfter,
    focusStreak,
    updatedAt: now.toISOString(),
  };
  return {
    kanaId: input.kanaId,
    dimension: input.dimension,
    card: updated,
    dueAfter: nextCard.due.toISOString(),
    stateAfter: Number(nextCard.state),
    focusBefore,
    focusAfter,
  };
}

/* ------------------------------------------------------------------ queue */

/** One dimension-slice waiting for review (the queue unit — NOT the card). */
export interface KanaSrsQueueEntry {
  kanaId: string;
  dimension: KanaSrsDimension;
  dueAt: string;
  /** Focus cards surface first within their due instant (weakness lock-in). */
  isFocus: boolean;
  state: number; // 0=New 1=Learning 2=Review 3=Relearning
  /**
   * The dimension's live FSRS Card fields (KANA-REVIEW-V3) — powers the
   * per-button interval previews resolved server-side. Absent only when a
   * caller built the entry without one (resolvers degrade honestly).
   */
  schedule?: {
    state: number;
    stability: number;
    difficulty: number;
    due: Date;
    last_review?: Date | null;
    reps: number;
    lapses: number;
  };
}

/**
 * Build the due queue: every dimension whose schedule is due, focus cards
 * first within the same due ordering, capped at `limit`.
 */
export function buildKanaSrsQueue(cards: readonly KanaSrsCard[], now: Date, limit = 20): KanaSrsQueueEntry[] {
  const entries: (KanaSrsQueueEntry & { dueMs: number })[] = [];
  for (const card of cards) {
    for (const dim of KANA_SRS_DIMENSIONS) {
      const schedule = card.dimensions[dim];
      if (!schedule) continue;
      const dueMs = schedule.due.getTime();
      if (dueMs > now.getTime()) continue;
      entries.push({
        kanaId: card.kanaId,
        dimension: dim,
        dueAt: schedule.due.toISOString(),
        isFocus: card.focusDimension === dim,
        state: Number(schedule.state),
        schedule: {
          state: Number(schedule.state),
          stability: schedule.stability,
          difficulty: schedule.difficulty,
          due: schedule.due,
          ...(schedule.last_review ? { last_review: schedule.last_review } : {}),
          reps: schedule.reps,
          lapses: schedule.lapses,
        },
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

/* ------------------------------------------------------------------ introduction */

/**
 * The gradual-introduction policy (mission §3/§4 — unreviewed dimensions
 * enter the cycle step by step, never all at once):
 *
 *  - a card whose recognition schedule is still Learning/New keeps the other
 *    dimensions parked (stabilize the primary first);
 *  - once recognition is in Review state (relatively stable), listening joins;
 *  - after listening stabilizes, writing joins; speaking last.
 */
export function introducePendingDimensions(
  card: KanaSrsCard,
  now: Date = new Date(),
): { card: KanaSrsCard; introduced: KanaSrsDimension[] } {
  const order: KanaSrsDimension[] = ['listening', 'writing', 'speaking'];
  const introduced: KanaSrsDimension[] = [];
  let dims = card.dimensions;
  let introAt = card.introducedAt;
  const rec = dims.recognition;
  const stable = (c: Card | undefined) => c !== undefined && Number(c.state) >= 2; // Review/Relearning
  const prior = (dim: KanaSrsDimension) =>
    dim === 'listening'
      ? stable(dims.recognition)
      : dim === 'writing'
        ? stable(dims.recognition) && stable(dims.listening)
        : stable(dims.recognition) && stable(dims.listening) && stable(dims.writing);
  for (const dim of order) {
    if (dims[dim]) continue;
    if (!prior(dim) || !rec) continue;
    dims = { ...dims, [dim]: createEmptyCard(now) };
    introAt = { ...introAt, [dim]: now.toISOString() };
    introduced.push(dim);
  }
  if (introduced.length === 0) return { card, introduced };
  return {
    card: { ...card, dimensions: dims, introducedAt: introAt, updatedAt: now.toISOString() },
    introduced,
  };
}

export type { Card, ReviewLog };
