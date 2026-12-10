'use client';
/* CARD-LAYOUT §1 (owner 2026-12-10): the card's height derives from the REAL
 * free space of its stage, not a static 100dvh ladder. The stage is the flex
 * row between the page chrome above and the rating row below; measuring its
 * own height (and re-measuring on resize / orientation / visualViewport /
 * stage resize) means the card fills exactly what the page actually has —
 * no dead band under the buttons, no overflow behind the bottom nav.
 *
 * The measured height becomes --review-card-h ON THE STAGE element (the card
 * consumes var(--review-card-h) as before — one source, every surface:
 * kana/vocab review, Review All, preview — they all render this hook through
 * the shared page shell). The width derives from the height (w = h × 0.72):
 * vertical, narrow, never square, and it grows on large screens instead of
 * stopping at the old 26–32rem cap.
 */
import { useEffect, useState } from 'react';

export function useViewportCardHeight(stageRef: React.RefObject<HTMLElement | null>) {
  const [cardH, setCardH] = useState<number | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const el = stage as HTMLElement;

    const measure = () => {
      /* The stage IS the free vertical space: the page's flex column gives it
       * everything between the header/prefs/session header and the rating
       * row. Its own box height is therefore the exact card height. */
      const h = Math.round(el.getBoundingClientRect().height);
      if (h <= 0) return; // not laid out yet — the ResizeObserver will retry
      /* Bounded only by usability: a card never collapses below a readable
       * minimum, and never grows absurdly on a huge monitor. The old 720px
       * cap was the owner's «too small» complaint on desktop — raise it so a
       * 1080p window can use the real free space. */
      setCardH(Math.max(220, Math.min(h, 1200)));
    };

    measure();
    const vv = typeof window !== 'undefined' ? (window.visualViewport ?? undefined) : undefined;
    const events: Array<[EventTarget, string]> = [
      [window, 'resize'],
      [window, 'orientationchange'],
      [document, 'visibilitychange'],
    ];
    if (vv) events.push([vv, 'resize'], [vv, 'scroll']);
    const cleanups = events.map(([target, name]) => {
      const fn = () => measure();
      target.addEventListener(name, fn, { passive: true });
      return () => target.removeEventListener(name, fn);
    });
    /* The stage's height changes when the prefs bar wraps, the session
     * header settles, the bottom nav appears/disappears, or the card itself
     * is remounted — observe the stage, not just the window. */
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measure()) : null;
    ro?.observe(el);
    const t = window.setTimeout(measure, 300);
    return () => {
      cleanups.forEach((c) => c());
      ro?.disconnect();
      window.clearTimeout(t);
    };
  }, [stageRef]);

  return cardH;
}
