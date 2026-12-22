/**
 * HANASO — the touch swipe laws (Phase-3 CP-5) — PURE.
 *
 * The review card already has the owner-approved carousel gesture (drag
 * LEFT → the next card, drag RIGHT → the previous). What it lacked was the
 * DOMINANT-AXIS law: a vertical page scroll that starts on the card could
 * register as a tap (an accidental flip) or drag the card sideways. These
 * helpers make the axis decision explicit and testable:
 *  - a gesture is only a swipe candidate once it passes the start threshold;
 *  - the FIRST axis to dominate decides — vertical dominance cancels the
 *    gesture (the page keeps scrolling, the card never moves, nothing flips);
 *  - a release below the threshold in BOTH axes is the only true tap.
 */

export const SWIPE_START_THRESHOLD_PX = 8;

export type SwipeAxisDecision = 'pending' | 'horizontal' | 'vertical';

/** Decide the axis from the total delta since the pointerdown. */
export function decideSwipeAxis(dx: number, dy: number, threshold = SWIPE_START_THRESHOLD_PX): SwipeAxisDecision {
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  if (absX < threshold && absY < threshold) return 'pending';
  return absY > absX ? 'vertical' : 'horizontal';
}

/** A tap is a release that never crossed the threshold on EITHER axis. */
export function isTapRelease(dx: number, dy: number, threshold = SWIPE_START_THRESHOLD_PX): boolean {
  return Math.abs(dx) < threshold && Math.abs(dy) < threshold;
}
