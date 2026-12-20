/**
 * HANASO — LOCAL FSRS PREVIEW (Phase-3 CP-2).
 *
 * Offline, the learner still deserves the real per-button intervals and the
 * «مرور بعدی» line — the pack carries the item's own FSRS Card state, so the
 * same ts-fsrs engine (same parameters as the server, fuzz off) computes the
 * preview locally.
 *
 * THE LAW: this is a PREVIEW ONLY. It is never persisted and never sent; the
 * server's FSRS is the single final scheduler at sync time (a multi-device
 * conflict resolves there). A malformed/absent card state → null (the runner
 * honestly renders no due line instead of a fabricated number).
 */
import { fsrs, generatorParameters, Rating, type Card, type Grade } from 'ts-fsrs';

import type { FsrsCardState, PendingRating } from './types';

const GRADE: Record<PendingRating, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

const PARAMETERS = generatorParameters({ enable_fuzz: false });

function asDate(value: string | Date | null | undefined): Date | null {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'string') {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  return null;
}

/** The next due ISO for a rating, or null when the card state is unusable. */
export function localDueAfter(
  schedule: FsrsCardState | null | undefined,
  rating: PendingRating,
  now: Date = new Date(),
): string | null {
  if (!schedule || typeof schedule.stability !== 'number' || !Number.isFinite(schedule.stability)) return null;
  const due = asDate(schedule.due) ?? now;
  const card = {
    due,
    stability: schedule.stability,
    difficulty: typeof schedule.difficulty === 'number' ? schedule.difficulty : 0,
    elapsed_days: schedule.elapsed_days ?? 0,
    scheduled_days: schedule.scheduled_days ?? 0,
    reps: schedule.reps ?? 0,
    lapses: schedule.lapses ?? 0,
    state: schedule.state,
    last_review: asDate(schedule.last_review),
    learning_steps: 0,
  } as Card;
  try {
    const result = fsrs(PARAMETERS).next(card, now, GRADE[rating]);
    return result.card.due.toISOString();
  } catch {
    return null;
  }
}
