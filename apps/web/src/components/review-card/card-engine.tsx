'use client';
/**
 * THE SHARED CARD ENGINE (review-unify 2026-12-08) — ONE flashcard engine for
 * every review surface.
 *
 * This file is a VERBATIM extraction from the kana reference runner
 * (`app/review/kana/kana-review-runner.tsx`, V9/V10 — the design contract in
 * its header §1–§7): the stage, the 3D flip, the exit/enter transitions, the
 * drag hand, the flip lock windows and the transform ordering are THE SAME
 * CODE that the owner approved for kana — moved, not rewritten. Both runners
 * (kana + vocab) consume this engine, so the two surfaces cannot drift again
 * (the mission: «یک Card Surface مشترک، یک Flip Mechanism مشترک …»).
 *
 * Runners keep ONLY their surface-specific content: the facet's front, the
 * back dossier rows, and the API calls (rating/skip/back/reveal). Everything
 * visual/kinetic lives here.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { decideSwipeAxis, isTapRelease } from '@/modules/gestures/swipe';
import { notify } from '@/lib/toast';
import { hapticFeedback } from '@/lib/haptics';

import { useViewportCardHeight } from '@/components/review-card/use-viewport-card-height';
import { fa } from '@/messages/fa';

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

/** FSRS interval (ms → human fa). Learning steps are MINUTES (1m/10m) —
 * V9 (mission §1: real minute scheduling under the buttons): a 1m step
 * reads «۱ دقیقه» — «کمتر از ۱ دقیقه» only under ~50s (fuzz tail). */
export function intervalLabelFa(ms: number): string {
  if (ms < 50_000) return 'کمتر از ۱ دقیقه';
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return `${faNum(minutes)} دقیقه بعد`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${faNum(hours)} ساعت بعد`;
  const days = Math.round(hours / 24);
  if (days < 31) return days === 1 ? 'فردا' : `${faNum(days)} روز دیگر`;
  const months = Math.round(days / 30);
  return months === 1 ? 'یک ماه بعد' : `${faNum(months)} ماه بعد`;
}

/** next-due display after submit: compact fa human interval. */
export function dueLabel(iso: string): string {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 60_000) return 'همین امروز';
  return intervalLabelFa(ms);
}

/** Flip duration (ms) — the lock window matches the animation. */
export const FLIP_MS = 480;
/** Card-exit duration (ms): out to the thrown edge, then the next enters from
 * the opposite one. V10 (owner feedback): 420ms felt slow — the gap between the
 * old card leaving and the new one arriving dragged. 240ms out + 200ms in keeps the
 * motion legible but brisk (the flip stays 480 — different gesture).
 * WRITING-UX-RESTORE §3 (2026-12-13): the owner's carousel contract — drag LEFT
 * = the NEXT card (exits LEFT, enters from the RIGHT); drag RIGHT = the PREVIOUS
 * card (exits RIGHT, enters from the LEFT). The exit always follows the finger.
 * DIRECTION-PASS (2026-12-14): the 'in' phase is now an instant OFF-SCREEN park
 * at the entry edge (transition: none) and the opacity crossfade is GONE — the
 * exit and the entry are both fully opaque, so the carousel direction reads
 * unambiguously. Timings and easing are untouched. */
export const SWAP_MS = 240;
export const SWAP_IN_MS = 200;

export type SwapState = 'idle' | 'out' | 'in' | 'back-out' | 'back-in';

/* ------------------------------------------------------------ the engine hook */

/** The motion state of ONE runner session — flip in place, slide swap, drag
 *  hand, flip-lock windows and the skip toast. Extracted verbatim from the
 *  kana runner's body; the two runners bind their own API calls on top. */
export interface CardEngineApi<C> {
  index: number;
  setIndex: React.Dispatch<React.SetStateAction<number>>;
  card: C | undefined;
  revealed: boolean;
  setRevealed: React.Dispatch<React.SetStateAction<boolean>>;
  flipLock: boolean;
  swap: SwapState;
  dragPx: number | null;
  /** Flip BOTH ways in place (§2) — guarded by the lock and the runner's veto. */
  reveal: () => void;
  /** §2 exit (WRITING-UX-RESTORE §3): out to the LEFT edge (no rotation — the
   *  card follows the leftward throw), then `next()` runs and the next card
   *  enters from the RIGHT. */
  advance: (next: () => void) => void;
  /** The mirror: out to the RIGHT edge, the previous card re-enters from the LEFT. */
  retreat: (next: () => void) => void;
  /** The unanswered-skip notice — the SITE-WIDE global toast (owner mission
   *  §5, 2026-12-14): sonner portals it to the page bottom, above every
   *  component, out of the layout flow, and it auto-dismisses. It never lives
   *  inside the card or a container that unmounts on a card change. */
  showSkipNote: (text: string) => void;
  resetDrag: () => void;
  cardBodyRef: React.RefObject<HTMLElement | null>;
  onCardPointerDown: (e: React.PointerEvent<HTMLElement>) => void;
  onCardPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
  onCardPointerEnd: (e: React.PointerEvent<HTMLElement>) => void;
  onCardClick: (e: React.MouseEvent<HTMLElement>) => void;
}

export function useCardEngine<C>(opts: {
  deck: C[];
  initialRevealed?: boolean;
  /** Persist the face (V6 §7) — the runner's reveal POST. */
  heartbeat?: (card: C | undefined, revealed: boolean) => void;
  /** RIGHT pull resolved — the runner's skip semantics (no rating). */
  gestureForward?: () => void;
  /** LEFT pull resolved — the runner's rewind semantics. */
  gestureBackward?: () => void;
  /** Runner veto (e.g. the vocab writing front owns its own surface). */
  flipVeto?: (card: C | undefined) => boolean;
  /** Set when the session already ended — gestures stand down. */
  done?: boolean;
}): CardEngineApi<C> {
  const { deck, initialRevealed = false } = opts;
  const heartbeatRef = useRef(opts.heartbeat);
  heartbeatRef.current = opts.heartbeat;
  const forwardRef = useRef(opts.gestureForward);
  forwardRef.current = opts.gestureForward;
  const backwardRef = useRef(opts.gestureBackward);
  backwardRef.current = opts.gestureBackward;
  const vetoRef = useRef(opts.flipVeto);
  vetoRef.current = opts.flipVeto;
  const doneRef = useRef(opts.done);
  doneRef.current = opts.done;

  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(initialRevealed);
  const [flipLock, setFlipLock] = useState(false); // clicks swallowed mid-flip
  const [swap, setSwap] = useState<SwapState>('idle');
  const [dragPx, setDragPx] = useState<number | null>(null);
  const drag = useRef<{ startX: number; startY: number; moved: boolean; id: number } | null>(null);
  const cardBodyRef = useRef<HTMLElement | null>(null);

  const resetDrag = useCallback(() => {
    drag.current = null;
    setDragPx(null);
  }, []);

  /** Reset per-card transient state on advance — V8: the drag state too.
   *  A stuck dragPx (pointerup lost) would freeze the card un-transitioned;
   *  this sweep is the belt to the capture braces. */
  useEffect(() => {
    drag.current = null;
    setDragPx(null);
  }, [index]);

  /** THE CARD EXIT (§2, WRITING-UX-RESTORE §3): the current card slides OUT to
   * the LEFT edge — the continuation of the leftward throw — WITHOUT rotating;
   * then the next card enters from the RIGHT. The exit is pure translateX — the
   * flip never fires here (V5's spin-then-leave is exactly what the owner
   * rejected). */
  const advance = useCallback((next: () => void) => {
    setFlipLock(true);
    setSwap('out');
    window.setTimeout(() => {
      next();
      setSwap('in');
      window.setTimeout(() => {
        setSwap('idle');
        setFlipLock(false);
      }, SWAP_IN_MS);
    }, SWAP_MS);
  }, []);

  /** The mirror: the current card slides out to the RIGHT edge — the
   * continuation of the rightward throw — and the previous card re-enters
   * from the LEFT. */
  const retreat = useCallback((next: () => void) => {
    setFlipLock(true);
    setSwap('back-out');
    window.setTimeout(() => {
      next();
      setSwap('back-in');
      window.setTimeout(() => {
        setSwap('idle');
        setFlipLock(false);
      }, SWAP_IN_MS);
    }, SWAP_MS);
  }, []);

  /** THE FLIP (§2): the SAME card turns over in place — BOTH ways. The lock
   *  releases when the turn finishes; taps during the turn swallow. */
  const reveal = useCallback(() => {
    if (flipLock) return;
    const card = deck[index];
    if (vetoRef.current?.(card)) return;
    setFlipLock(true);
    setRevealed((r) => {
      const next = !r;
      heartbeatRef.current?.(card, next);
      return next;
    });
    window.setTimeout(() => setFlipLock(false), FLIP_MS);
  }, [flipLock, deck, index]);

  const showSkipNote = useCallback((text: string) => {
    /* THE GLOBAL SITE TOAST (owner mission §5): sonner portals the message to
     * the page bottom (the Toaster in app/layout.tsx — position bottom-center),
     * ABOVE every component, out of the layout flow, and auto-dismisses after
     * a short hold. It never lives inside the card or a container that
     * unmounts on a card change, and mounting it never shifts the layout. */
    notify('info', text, { duration: 2600 });
  }, []);

  /* ————— THE HAND (directional — WRITING-UX-RESTORE §3) —————
   * Tap on the card body = flip BOTH ways (question ⇄ answer). A drag tracks
   * the pointer 1:1. Released past the threshold: thrown LEFT → the NEXT
   * card (the card continues out to the left, the next enters from the
   * right); thrown RIGHT → the PREVIOUS card returns (the mirror).
   * Interactive children (audio play, writing pad, recorder) stop the
   * gesture: tapping them NEVER flips the whole card — and drawing on the
   * writing canvas can never be mistaken for a swipe.
   *
   * THE STUCK-CARD FIX: the pointer is CAPTURED on press, so pointerup/
   * outside still resolves the gesture; and every exit path ends with
   * resetDrag() — dragPx can never survive into the next card. */
  const isInteractive = (el: HTMLElement | null): boolean => {
    for (let node: HTMLElement | null = el; node; node = node.parentElement) {
      if (node === cardBodyRef.current) return false; // reached the card body
      const tag = node.tagName;
      if (tag === 'BUTTON' || tag === 'A' || tag === 'CANVAS' || tag === 'INPUT' || tag === 'TEXTAREA') return true;
      if (node.closest && (node.closest('[data-no-flip]') || node.closest('[data-writing-canvas]'))) return true;
    }
    return false;
  };

  const onCardPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (doneRef.current || flipLock || swap !== 'idle') return;
    if (isInteractive(e.target as HTMLElement)) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId); // release outside the card still fires
    } catch {
      /* older browsers — the window listener below is the safety net */
    }
    drag.current = { startX: e.clientX, startY: e.clientY, moved: false, id: e.pointerId };
  };

  const onCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved) {
      const axis = decideSwipeAxis(dx, dy); // PHASE-3 CP-5: the dominant axis decides
      if (axis === 'pending') return; // sub-threshold = (still) a click
      if (axis === 'vertical') {
        /* a vertical page scroll wins — the gesture is cancelled forever:
         * the card never moves, and the release is NOT a flip. */
        drag.current = null;
        return;
      }
      d.moved = true;
    }
    setDragPx(dx); // the card follows the pointer while it is held
  };

  const onCardPointerEnd = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved) {
      resetDrag(); // clears any sub-threshold residue
      if (isTapRelease(dx, dy)) {
        reveal(); // a real tap flips BOTH ways — a vertical nudge never does
        hapticFeedback('light');
      }
      return;
    }
    const cardW = cardBodyRef.current?.offsetWidth ?? 300;
    const thrown = Math.abs(dx) > Math.max(90, cardW * 0.35); // distance threshold
    resetDrag(); // spring-back / exit transition takes over
    if (!thrown) return; // under threshold — the card eases home
    if (dx < 0)
      forwardRef.current?.(); // LEFT throw → the NEXT card
    else backwardRef.current?.(); // RIGHT throw → the PREVIOUS card returns
  };

  /** A click that bubbled from a non-interactive part AFTER a completed drag
   *  must not also flip — suppressed via the moved flag path above. */
  const onCardClick = (e: React.MouseEvent<HTMLElement>) => {
    if (isInteractive(e.target as HTMLElement)) return;
    e.preventDefault();
  };

  return {
    index,
    setIndex,
    card: deck[index],
    revealed,
    setRevealed,
    flipLock,
    swap,
    dragPx,
    reveal,
    advance,
    retreat,
    showSkipNote,
    resetDrag,
    cardBodyRef,
    onCardPointerDown,
    onCardPointerMove,
    onCardPointerEnd,
    onCardClick,
  };
}

/* --------------------------------------------------------- the card shell */

/** THE FLASHCARD (§1) — stage + rotating article. The markup is the kana
 *  reference verbatim: perspective on the STAGE, translate-first transform
 *  order, bounded width, hairline frame, raised shadow. `surface` tags the
 *  surface-specific data attribute alongside the shared ones. */
export function ReviewCardShell({
  engine,
  surface,
  front,
  back,
}: {
  engine: CardEngineApi<unknown>;
  /** 'kana' | 'vocab' | 'legacy' — keeps each surface's existing DOM hooks
   * alive (ROOT-FIX §6: the legacy deck rides the same shell). */
  surface: 'kana' | 'vocab' | 'legacy';
  front: ReactNode;
  back: ReactNode;
}) {
  const { swap, dragPx, revealed } = engine;
  /* CARD-LAYOUT §1 (owner 2026-12-10): the card's height is measured from
   * the REAL visible viewport (visualViewport — mobile chrome bars included)
   * minus the page chrome actually above/below the stage. The stage ref feeds
   * the measurement; the result overrides --review-card-h on the stage, so
   * EVERY surface through this shell (review, Review All, preview) gets the
   * same viewport-truth height. The width still derives from the height —
   * the card stays vertical and narrow. */
  const stageRef = useRef<HTMLDivElement | null>(null);
  const measuredCardH = useViewportCardHeight(stageRef);
  /* The width follows the SAME live height (tarot ratio 0.72). The old code
   * only set a maxWidth, so the base --review-card-w token (26–32rem) kept
   * the card narrow even when the measured height was large. Setting the
   * width itself makes the card grow in BOTH dimensions on a large screen.
   * On a very short landscape viewport the 0.72 ratio makes the card too
   * narrow for the Persian answer (the meaning overflowed a 144px card);
   * relax to a square there — the only way the essential answer fits. */
  const ratio = typeof window !== 'undefined' && window.innerHeight <= 560 ? 1 : 0.72;
  const cardW = measuredCardH != null ? Math.round(measuredCardH * ratio) : null;
  /* The exit transform: pure horizontal slide, NO rotation (§2). The exit
   * follows the finger: the 'out' path (next) leaves LEFT (−115%) and the
   * next card enters from the RIGHT; the rewind path (previous) leaves RIGHT
   * (+115%) and the previous card re-enters from the LEFT. */
  const swapTransform =
    swap === 'out'
      ? 'translateX(-115%)'
      : swap === 'in'
        ? 'translateX(115%)'
        : swap === 'back-out'
          ? 'translateX(115%)'
          : swap === 'back-in'
            ? 'translateX(-115%)'
            : 'translateX(0)';

  return (
    <div
      ref={stageRef}
      className="flex w-full justify-center [perspective:1600px]"
      data-review-stage
      {...(surface === 'kana'
        ? { 'data-kana-stage': true }
        : surface === 'vocab'
          ? { 'data-vocab-stage': true }
          : { 'data-legacy-stage': true })}
      data-surface={surface}
      style={
        /* DIRECTION-PASS: NO stage opacity crossfade — the card leaves and
         * arrives fully opaque; the 'in' park below jumps between two
         * off-screen edges, so nothing needs to be hidden mid-swap. */
        measuredCardH != null ? ({ '--review-card-h': `${measuredCardH}px` } as CSSProperties) : undefined
      }
    >
      <article
        ref={engine.cardBodyRef as React.RefObject<HTMLElement>}
        /* REVIEW-STABILITY (2026-12-09): the ONE card box. The kana reference
         * measures (--review-card-w / --review-card-h, styles/tokens.css) —
         * the same width ladder the shell had (26rem → sm 28rem → md 32rem)
         * plus a FIXED height per breakpoint. Content never resizes the card:
         * a very short and a very long card occupy the SAME box; long content
         * scrolls inside its face (one scroll), the frame stays constant. */
        className="grid touch-none select-none rounded-2xl border border-ink-faint/25 bg-card shadow-[var(--shadow-raised)]"
        data-review-card
        {...(surface === 'kana'
          ? { 'data-kana-card': true }
          : surface === 'vocab'
            ? { 'data-vocab-card': true }
            : { 'data-legacy-card': true })}
        style={{
          width: cardW != null ? `min(${cardW}px, 100%)` : 'min(var(--review-card-w), 100%)',
          height: 'var(--review-card-h)',
          /* CARD-LAYOUT §1: with the measured height on the stage, derive the
           * width from the SAME live height (w = h × 0.72) so the card grows
           * in both dimensions and never stops at the old 32rem cap. */
          ...(cardW != null ? { maxWidth: `${cardW}px` } : {}),
          gridTemplateAreas: '"card"',
          gridTemplateRows: '100%', // the face row IS the box — both faces fill it exactly, content never stretches it
          transformStyle: 'preserve-3d',
          // V7 (owner report 2026-12-06 #2): TRANSLATE FIRST, rotate second.
          // With rotate leading, a flipped card's translateX(+115%) mirrored
          // into a LEFT exit. Order matters: translate(→right) then rotateY —
          // the slide keeps its world direction on both faces.
          //
          // V7 §2-b (the hand): while a drag is LIVE the translation is the
          // finger's offset and the CSS transition is OFF — the card tracks
          // the pointer 1:1 like a held physical card; released under the
          // throw threshold, the spring-back transition eases it home.
          transform: `translateX(${dragPx ?? 0}px) ${swapTransform} ${revealed ? 'rotateY(180deg)' : 'rotateY(0deg)'}`,
          /* V10: the duration follows the gesture — the flip (in-place
           * turn) keeps its 480; the swap out runs its own shorter window
           * so the visual never lags the JS lock.
           * DIRECTION-PASS: 'in'/'back-in' PARK at the entry edge with NO
           * transition — the jump between the two off-screen edges is
           * instant and invisible; the entry slide then plays on the
           * 'idle' transition. */
          transition:
            dragPx !== null
              ? 'none'
              : swap === 'out' || swap === 'back-out'
                ? `transform ${SWAP_MS}ms cubic-bezier(.2,.7,.3,1)`
                : swap === 'in' || swap === 'back-in'
                  ? 'none'
                  : 'transform 480ms cubic-bezier(.2,.7,.3,1)',
          cursor: 'grab',
        }}
        title={fa.kanaReview.swipeSkipHint}
        data-flipped={revealed ? 'true' : 'false'}
        data-swap={swap}
        data-dragging={dragPx !== null ? 'true' : 'false'}
        aria-live="polite"
        onPointerDown={engine.onCardPointerDown}
        onPointerMove={engine.onCardPointerMove}
        onPointerUp={engine.onCardPointerEnd}
        onPointerCancel={engine.onCardPointerEnd}
        onClick={engine.onCardClick}
      >
        {/* -------- FRONT — asks ONLY this facet's question --------
            REVIEW-STABILITY: the face FILLS the fixed box (the grid row is
            100%). `justify-center-safe` keeps the centered look for normal
            content and falls back to start when it overflows, so nothing is
            clipped at the top; the face itself is the ONE scroll area
            (pan-y keeps native vertical touch scrolling under the card's
            horizontal drag hand). -------- */}
        <div
          className="flex min-h-0 flex-col items-center justify-center-safe gap-3 overflow-y-auto px-5 py-4 text-center [touch-action:pan-y] sm:py-6"
          style={{ gridArea: 'card', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          data-review-front
          {...(surface === 'kana'
            ? { 'data-kana-front': true }
            : surface === 'vocab'
              ? { 'data-vocab-front': true }
              : { 'data-legacy-front': true })}
        >
          {front}
        </div>
        {/* -------- BACK (§3) — a condensed answer sheet, SAME level — the
            same fixed box, the same one-scroll rule -------- */}
        <div
          className="flex min-h-0 flex-col gap-2 overflow-y-auto px-4 py-3 [touch-action:pan-y] sm:px-5"
          style={{
            gridArea: 'card',
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          data-review-back
          {...(surface === 'kana'
            ? { 'data-kana-back': true }
            : surface === 'vocab'
              ? { 'data-vocab-back': true }
              : { 'data-legacy-back': true })}
        >
          {back}
        </div>
      </article>
    </div>
  );
}
