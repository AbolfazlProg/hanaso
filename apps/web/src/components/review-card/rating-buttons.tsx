'use client';
/**
 * THE SHARED RATING SYSTEM (review-unify) — the four Anki buttons of the kana
 * reference (V9/V10), verbatim: label + the REAL FSRS interval under each
 * button + the gray `!` tooltip (hover on desktop, tap on mobile). Extracted
 * so kana and vocab rate with the exact same surface (mission §2 — «یک Rating
 * System مشترک»).
 */
import { useState } from 'react';

import { fa } from '@/messages/fa';
import { hapticFeedback } from '@/lib/haptics';
import { dueLabel, intervalLabelFa, type Rating } from './card-engine';

/** The gray `!` affordance: hover on desktop (group-hover pairs with explicit
 *  state) and tap on mobile (click toggles) reveal the SHORT hint — the long
 *  descriptions never occupy layout space. */
export function HintDot({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      <span
        role="button"
        tabIndex={0}
        aria-label={fa.kanaReview.hintA11y}
        onClick={(e) => {
          e.stopPropagation(); // never triggers the parent rating button
          setOpen((v) => !v);
        }}
        onBlur={() => setOpen(false)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="flex size-5 cursor-pointer items-center justify-center rounded-full border border-ink-faint/50 bg-paper text-[11px] font-bold leading-none text-ink-soft transition-colors hover:border-ink-soft hover:text-ink"
        data-hint-dot
      >
        !
      </span>
      {open ? (
        <span
          role="tooltip"
          className="absolute bottom-full right-1/2 z-20 mb-1.5 w-44 translate-x-1/2 rounded-md border border-ink-faint/30 bg-ink px-2.5 py-1.5 text-center text-caption leading-snug text-paper shadow-md"
          data-hint-pop
        >
          {text}
        </span>
      ) : null}
    </span>
  );
}

/** THE FOUR BUTTONS (§4) — label + real interval + `!` tooltip. In the flow
 *  right below the card (§5 — never overlapping the card); the long
 *  descriptions live in the tooltips only. */
export function RatingButtons({
  intervals,
  revealed,
  submitting,
  flipLock,
  onRate,
  nextDue,
}: {
  /** Real per-button FSRS intervals (ms) — server-computed with the learner's
   *  own engine; null entries render no sub-label (honest-absent). */
  intervals: Partial<Record<Rating, number>> | null | undefined;
  revealed: boolean;
  submitting: boolean;
  flipLock: boolean;
  onRate: (rating: Rating) => void;
  /** ISO due of the just-applied answer — renders the «مرور بعدی» line. */
  nextDue?: string | null;
}) {
  const ANKI_BUTTONS: {
    value: Rating;
    label: string;
    hint: string;
    tone: string;
    intervalMs: number | null;
  }[] = [
    {
      value: 'again',
      label: fa.kanaReview.again,
      hint: fa.kanaReview.againHint,
      tone: 'border-error/60 text-error hover:bg-error/10',
      intervalMs: intervals?.again ?? null,
    },
    {
      value: 'hard',
      label: fa.kanaReview.hard,
      hint: fa.kanaReview.hardHint,
      tone: 'border-amber-600/60 text-amber-700 hover:bg-amber-100',
      intervalMs: intervals?.hard ?? null,
    },
    {
      value: 'good',
      label: fa.kanaReview.good,
      hint: fa.kanaReview.goodHint,
      tone: 'border-indigo/60 text-indigo-deep hover:bg-indigo-wash',
      intervalMs: intervals?.good ?? null,
    },
    {
      value: 'easy',
      label: fa.kanaReview.easy,
      hint: fa.kanaReview.easyHint,
      tone: 'border-success/60 text-success hover:bg-success/10',
      intervalMs: intervals?.easy ?? null,
    },
  ];
  return (
    /* POST-RELEASE CP11 — ONE grid item: the buttons row + the next-due line
     * wrapped together so the runner sections' `grid-rows-[auto_1fr_auto]`
     * never grows an implicit 4th row (each extra grid child costs a gap of
     * slack and shaves the card's stage). */
    <div className="flex flex-col gap-1" data-rating-block>
      {/* ROOT-FIX §5 (Issue #247) — the four buttons sit in ONE row on every
          breakpoint (the old grid-cols-2 stacked them 2×2 on mobile). Compact,
          equal cells: same width, same height, the REAL FSRS interval under
          each label, a comfortable touch target.
          POST-RELEASE CP11 — the buttons stay COMPACT (py-1 + min-h-11): the
          freed vertical space belongs to the CARD, never to the buttons; the
          44px minimum keeps the touch target honest (WCAG 2.2). */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2" data-anki-buttons>
        {ANKI_BUTTONS.map((b) => (
          <button
            key={b.value}
            type="button"
            disabled={!revealed || submitting || flipLock}
            onClick={() => {
              hapticFeedback('medium');
              onRate(b.value);
            }}
            className={`flex min-h-11 w-full flex-col items-center justify-center gap-0.5 rounded-md border-2 bg-card px-1 py-1 text-center transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:opacity-50 sm:min-h-11 ${b.tone}`}
            data-rating={b.value}
          >
            <span className="flex items-center gap-1 text-caption font-black sm:text-small">
              {b.label}
              <HintDot text={b.hint} />
            </span>
            {b.intervalMs !== null ? (
              <span className="text-micro font-bold leading-tight sm:text-caption" data-interval={b.value}>
                {intervalLabelFa(b.intervalMs)}
              </span>
            ) : null}
          </button>
        ))}
      </div>
      {nextDue ? (
        <p className="text-caption text-center text-ink-faint" data-next-due>
          {fa.kanaReview.nextDue(dueLabel(nextDue))}
        </p>
      ) : null}
    </div>
  );
}
