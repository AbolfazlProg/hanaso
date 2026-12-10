'use client';
/* CARD-LAYOUT §1 (owner 2026-12-10): the card's height derives from the REAL
 * visible viewport, not a static 100dvh ladder. dvh already tracks the
 * dynamic viewport on modern browsers, but the owner's law is stronger: the
 * card + the four rating buttons must FILL the usable area between the page
 * header and the bottom nav — measured from the live DOM, reacting to window
 * resize, orientation change AND mobile chrome show/hide (visualViewport).
 *
 * The measured free space becomes --review-card-h ON THE STAGE element (the
 * card consumes var(--review-card-h) as before — one source, every surface:
 * kana/vocab review, Review All, preview — they all render this hook through
 * the shared page shell).
 *
 * Law: height = clamp(minH, freeSpace, maxH) where freeSpace is the real gap
 * between the stage's own top and the rating row + bottom chrome below it.
 * The width still derives from the height (w = h × 0.72) — vertical, narrow,
 * never square. */

import { useEffect, useState } from 'react';

export function useViewportCardHeight(stageRef: React.RefObject<HTMLElement | null>) {
  const [cardH, setCardH] = useState<number | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const el = stage as HTMLElement;
      /* the stage's own top is the real boundary ABOVE the card (page header,
       * prefs bar, site chrome — whatever the page actually renders). */
      const stageTop = el.getBoundingClientRect().top + window.scrollY;
      /* the visual viewport height is the REAL visible area — mobile chrome
       * bars hide => it grows; bars show => it shrinks (dvh can lag a frame). */
      const visible = typeof window.visualViewport !== 'undefined' ? window.visualViewport.height : window.innerHeight;
      /* below the card: the rating row lives right after the stage — measure
       * it from the DOM (fallback ~3.25rem + gap) — plus the bottom nav
       * (~3.625rem) + its safe-area + the page's bottom padding (~1rem). */
      let ratingRowH = 52 + 8;
      const next = el.nextElementSibling;
      if (next && (next as HTMLElement).matches('[data-rating-row], .rating-row')) {
        ratingRowH = (next as HTMLElement).getBoundingClientRect().height + 8;
      }
      const bottomNavH = 58 + 8;
      const pad = 12;
      const free = visible - stageTop - ratingRowH - bottomNavH - pad;
      /* the law: bounded — never below a usable minimum, never absurd */
      setCardH(Math.max(240, Math.min(free, 720)));
    };

    measure();
    const vv = typeof window !== 'undefined' ? window.visualViewport : undefined;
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
    /* a late re-measure catches fonts/prefs rows that settle a frame later */
    const t = window.setTimeout(measure, 300);
    return () => {
      cleanups.forEach((c) => c());
      window.clearTimeout(t);
    };
  }, [stageRef]);

  return cardH;
}
