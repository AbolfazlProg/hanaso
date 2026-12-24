/**
 * HANASO — the LEARNING REQUEUE window (FSRS/Anki audit CP7, 2026-12-24).
 *
 * THE BUG (owner report): a card rated «دوباره» (Again) — scheduled +1..10
 * minutes by FSRS's learning steps — never returned in the same session, and
 * the session reported «همهٔ کارت‌های امروز مرور شده‌اند» while the step was
 * still pending. That violated Anki's learning-queue law: a learning card
 * stays in TODAY'S loop; the session is not finished while a step remains.
 *
 * THE LAW (the old per-kana pinned tail, `kana-srs/store.ts` §A — resurrected
 * at the ONE-session level): after an applied rating, if the card's new due
 * instant is within this window, the graded entry REJOINS the session's tail
 * (a pure queue move — FSRS itself is never touched by it; only the rating
 * moved the schedule). When the learner reaches the tail entry the step is
 * typically due or within minutes of it — exactly how Anki keeps learning
 * cards cycling inside a session (its learn-ahead behavior; our steps are
 * 1m/10m, so the earliness is always within Anki's default 20-minute
 * learn-ahead limit).
 *
 * A card whose new due is BEYOND the window (a day-scale graduate) left the
 * day's loop honestly — the session ends and the card returns on its real
 * due day. Refresh-safe either way: the pinned session reconciles with the
 * live due set on every load (fresh builds never serve early — that law is
 * untouched; only the SESSION tail carries the learning loop).
 */
export const LEARNING_REQUEUE_WINDOW_MS = 45 * 60 * 1000;

/** True when a graded card's new due instant keeps it in the day's loop. */
export function shouldRequeueLearningStep(
  dueAfterMs: number | null | undefined,
  windowMs: number = LEARNING_REQUEUE_WINDOW_MS,
): boolean {
  if (dueAfterMs === null || dueAfterMs === undefined) return false;
  return dueAfterMs <= windowMs;
}

/* --------------------------------------------- the embedded-runner handoff
 * CP7 — every embedded per-type runner hands its applied rating's dueAfter
 * to the unified session, so the session can apply the requeue law. */
export type AdvanceOutcome = 'rated' | 'skipped';

export interface AdvanceInfo {
  /** The graded card's new due instant minus now (ms) — null when unknown. */
  dueAfterMs?: number | null;
}

export type OnAdvance = (outcome: AdvanceOutcome, info?: AdvanceInfo) => void;

/** The dueAfter payload for the handoff (from the submit response's ISO). */
export function advanceInfoOfDueAfter(dueAfterIso: string | null | undefined): AdvanceInfo {
  if (!dueAfterIso) return { dueAfterMs: null };
  const ms = Date.parse(dueAfterIso) - Date.now();
  return { dueAfterMs: Number.isNaN(ms) ? null : ms };
}
