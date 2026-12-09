'use client';
/**
 * THE SHARED SESSION FRAME (review-unify) — the kana reference's session
 * furniture, verbatim: the header row (counter + preview badge + due chip +
 * skip), the unanswered-skip toast (shown → fade → unmount), the done screen,
 * the empty-queue note and the load-failure alert. ONE session interaction
 * for every review surface (mission §2 — «یک Session Interaction مشترک»).
 */
import Link from 'next/link';
import { ArrowRight, SkipForward } from 'lucide-react';

import { fa } from '@/messages/fa';

/** The session header — ROOT-FIX §5 (Issue #247): ONLY the small, low-key
 * counter «کارت X از Y» rides the session page (plus the tiny skip control
 * and the honest pref notices). The due chip, the facet chrome and the long
 * gesture/keyboard instructions are gone — the CARD owns the space. Hidden in
 * Review-All embedded mode (the unified runner owns the counter). */
export function SessionHeader({
  counter,
  preview = false,
  extraBadge,
  onSkip,
  hidden = false,
}: {
  /** e.g. «کارت ۳ از ۵» / «پیش‌نمایش ۱ از ۱». */
  counter: string;
  preview?: boolean;
  /** Runner-specific chip (e.g. «جنبهٔ نوشتن غیرفعال است») — functional, tiny. */
  extraBadge?: string | null;
  onSkip: () => void;
  hidden?: boolean;
}) {
  return (
    <div
      className={hidden ? 'hidden' : 'flex flex-wrap items-center justify-between gap-2'}
      aria-live="polite"
      data-session-header
    >
      <p className="text-caption font-bold text-ink-faint">
        {counter}
        {preview ? (
          <span
            data-preview-badge
            className="ms-2 rounded-full border border-indigo/50 bg-indigo-wash px-2 py-0.5 text-micro font-bold text-indigo-deep"
          >
            {fa.kanaReview.previewMode}
          </span>
        ) : null}
        {extraBadge ? (
          <span className="ms-2 rounded-full border border-ink-faint/40 px-2 py-0.5 text-micro font-bold text-ink-soft">
            {extraBadge}
          </span>
        ) : null}
      </p>
      <button
        type="button"
        onClick={onSkip}
        className="flex items-center gap-1.5 rounded-full border border-ink-faint/50 px-2.5 py-1 text-micro font-bold text-ink-faint transition-colors hover:bg-indigo-wash"
        title={fa.kanaReview.skipHint}
        data-session-skip
      >
        <SkipForward aria-hidden className="size-3" />
        {fa.kanaReview.skip}
      </button>
    </div>
  );
}

/** V10: the unanswered-skip note — a framed toast at the TOP, held ~1.9s
 *  then fading out gently. role=status keeps it announced. */
export function SkipNote({ note, notePhase }: { note: string | null; notePhase: 'shown' | 'fading' }) {
  if (!note) return null;
  return (
    <div
      role="status"
      data-skip-note
      aria-live="polite"
      className={`mx-auto flex w-fit items-center gap-2 rounded-xl border-2 border-indigo/40 bg-indigo-wash px-4 py-2 shadow-card transition-opacity duration-700 ${
        notePhase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <SkipForward aria-hidden className="size-4 text-indigo-deep" />
      <p className="text-small font-bold text-indigo-deep">{note}</p>
    </div>
  );
}

/** The session-end card (V8: the skipped note explains the nav badge). */
export function DoneScreen({
  preview = false,
  skipped = 0,
  backHref = '/',
  reviewHref = '/review',
}: {
  preview?: boolean;
  skipped?: number;
  backHref?: string;
  reviewHref?: string;
}) {
  return (
    <div
      role="status"
      className="flex flex-col gap-4 rounded-2xl border-2 border-success bg-card p-8 text-center shadow-card"
      data-review-done
    >
      <p className="text-h3 font-black text-success">
        {preview ? fa.kanaReview.previewDoneTitle : fa.kanaReview.doneTitle}
      </p>
      <p className="text-body text-ink-soft">{preview ? fa.kanaReview.previewDoneBody : fa.kanaReview.doneBody}</p>
      {skipped > 0 ? (
        <p className="text-small font-bold text-indigo-deep" data-done-skipped>
          {fa.kanaReview.doneSkippedNote(skipped)}
        </p>
      ) : null}
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href={backHref}
          className="flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
        >
          {fa.kanaReview.backHome}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <Link
          href={reviewHref}
          className="flex h-12 w-fit items-center gap-2 rounded-lg border border-ink px-6 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
        >
          {fa.kanaReview.backToReview}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </div>
  );
}

/** The honest empty queue (nothing due today). */
export function EmptyQueue() {
  return (
    <p className="rounded-xl border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
      {fa.home.reviewEmpty}
    </p>
  );
}

/** The load-failure alert. */
export function LoadFailed() {
  return (
    <div role="alert" className="rounded-xl border border-error bg-card p-5 text-body text-ink">
      {fa.kanaReview.loadFailed}
    </div>
  );
}

/** The focus badge (kana §1 hierarchy) — kept for surfaces that still crown a
 *  weak card; the session FRONT no longer carries facet chrome (§5). */
export function FocusBadge() {
  return (
    <span className="rounded-full bg-error/10 px-2.5 py-0.5 text-caption font-bold text-error">
      {fa.kanaReview.focusBadge}
    </span>
  );
}
