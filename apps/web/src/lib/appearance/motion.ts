/**
 * HANASO — the motion preference (Phase-3 CP-3).
 *
 * ONE question every animated surface asks: «should this move?». It honors
 * BOTH the OS accessibility setting and the learner's manual choice
 * (html[data-reduced-motion="reduce"]) — so the manual setting also stops
 * JS-driven motion (smooth scroll, canvas fades), not just CSS transitions.
 * Functional feedback is never removed by this flag: state changes, toasts
 * and results still appear (instantly).
 */
export function prefersReducedMotion(): boolean {
  if (typeof document !== 'undefined' && document.documentElement.dataset.reducedMotion === 'reduce') {
    return true;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
}
