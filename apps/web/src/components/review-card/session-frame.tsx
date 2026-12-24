'use client';
/**
 * THE SHARED SESSION FRAME (review-unify) — the kana reference's session
 * furniture, verbatim: the compact corner counter (plus preview badge / tiny
 * deck tag), the done screen, the empty-queue note and the load-failure
 * alert. ONE session interaction for every review surface (mission §2 —
 * «یک Session Interaction مشترک»). The unanswered-skip notice is the SITE-WIDE
 * global toast (card-engine's showSkipNote → sonner), never a local overlay:
 * it lives above every component, auto-dismisses, and survives card changes.
 * Skipping is a swipe/drag gesture on the card itself (owner mission
 * 2026-12-11): no separate «رد کردن» button competes with the four ratings.
 */
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { fa } from '@/messages/fa';

/** The session header — ROOT-FIX §5 (Issue #247) + owner mission 2026-12-11:
 * ONLY the small, low-key counter «کارت X از Y» rides the session page, in the
 * corner (plus the preview badge and a tiny deck tag). The old «رد کردن»
 * button is gone — skipping is the card's swipe/drag gesture. The due chip,
 * the facet chrome and the long gesture/keyboard instructions are gone — the
 * CARD owns the space. Hidden in Review-All embedded mode (the unified
 * runner owns the counter). */
export function SessionHeader({
  counter,
  preview = false,
  extraBadge,
  hidden = false,
}: {
  /** e.g. «کارت ۳ از ۵» / «پیش‌نمایش ۱ از ۱». */
  counter: string;
  preview?: boolean;
  /** Runner-specific chip (e.g. «واژگان») — functional, tiny. */
  extraBadge?: string | null;
  hidden?: boolean;
}) {
  /* POST-RELEASE CP11 — the ROW-SLOT LAW. The runner sections lay out as
   * `grid-rows-[auto_1fr_auto]` (header / card stage / rating row) and rely
   * on DOM order for row placement. `display:none` (the old `hidden`) REMOVES
   * the item from the grid, so in embedded mode (every /review/* session page
   * embeds a runner inside AllReviewRunner) the card stage slid into the
   * `auto` row and THE RATING ROW inherited `1fr` — the four buttons
   * stretched to swallow every spare pixel (measured 84px on a 390×844 phone
   * vs their 52px content) and the card could never grow into the free
   * space. Keeping a zero-height slot preserves the row mapping: header
   * =auto(0), stage =1fr (the card grows), rating =auto (its natural ~48px). */
  if (hidden) return <div className="h-0" aria-hidden data-session-header />;
  return (
    <div className="flex flex-wrap items-center justify-end gap-2" aria-live="polite" data-session-header>
      <p className="text-micro font-bold text-ink-faint">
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
      className="flex flex-col gap-4 rounded-lg border-2 border-success bg-card p-8 text-center shadow-card"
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
    <p className="rounded-lg border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
      {fa.home.reviewEmpty}
    </p>
  );
}

/** The load-failure alert. */
export function LoadFailed() {
  return (
    <div role="alert" className="rounded-lg border border-error bg-card p-5 text-body text-ink">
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
