'use client';

/**
 * HANASO — SceneIntro (POST-RELEASE CP16, 2026-12-25).
 *
 * THE shared lesson-start conversation-explanation card — one component,
 * every chapter (the anchor scene block's intro, wherever it renders:
 * the InlineDialoguePlayer's grouped pair AND the standalone scene block).
 *
 * The owner's order (the exact defects observed in production):
 *  - «متن زیاد و شلوغ»       → a SHORT SUMMARY first (the first sentence,
 *                              sentence-boundary cut) + an explicit
 *                              «نمایش بیشتر» toggle — collapsible again
 *                              with «نمایش کمتر»;
 *  - «فونت ریز حتی با Medium» → text-body (16px) — never text-small;
 *  - «ارتفاع خط نامناسب»      → the fa leading token (1.8);
 *  - «پدینگ کم»               → p-5, the card breathes;
 *  - «راست‌چینی غلط»          → the paragraph stays RTL right-aligned
 *                              (the Japanese runs ride MixedFaJaText's
 *                              own direction islands — the line never
 *                              flips the paragraph);
 *  - «محتوای آموزشی حذف نشود» → the full text is ONE tap away, nothing
 *                              is ever dropped — only folded.
 *
 * The summary law is a PURE exported function (unit-tested):
 * a short scene (≤ the fold threshold) renders whole with NO button; a
 * long scene folds at the last sentence boundary inside the window.
 */
import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { fa } from '@/messages/fa';
import { MixedFaJaText } from '@/components/curriculum/mixed-fa-ja-text';

/** The fold window — summaries stay under ~2 comfortable lines (fa). */
export const SCENE_FOLD_THRESHOLD = 160;

/** The ellipsis of an honest fold (the text continues — one tap away). */
const FOLD_ELLIPSIS = '…';

export interface SceneIntroSummary {
  /** What renders collapsed (null → render the whole text, no button). */
  summary: string | null;
  /** True → the scene is long enough to fold. */
  foldable: boolean;
}

/** PURE: the fold law — cut at the LAST sentence end inside the window. */
export function sceneIntroSummary(bodyFa: string, threshold = SCENE_FOLD_THRESHOLD): SceneIntroSummary {
  const text = bodyFa.trim();
  if (text.length <= threshold) return { summary: null, foldable: false };

  /* the last sentence terminator (۔ . ! ? ؟ …) + its closing marks inside the window */
  const window = text.slice(0, threshold + 40);
  let cut = -1;
  for (const mark of ['.', '!', '?', '؟', '…', '۔']) {
    const at = window.lastIndexOf(mark);
    if (at > 20 && at <= threshold) cut = Math.max(cut, at + 1);
  }
  if (cut === -1) {
    /* no sentence end inside the window — fall back to the last space */
    const space = window.lastIndexOf(' ');
    cut = space > 40 ? space : threshold;
  }
  const summary = text.slice(0, cut).trim();
  return { summary: summary.length > 0 ? summary + FOLD_ELLIPSIS : null, foldable: Boolean(summary) };
}

export function SceneIntro({ titleFa, bodyFa }: { titleFa?: string; bodyFa: string }) {
  const [expanded, setExpanded] = useState(false);
  const { summary, foldable } = sceneIntroSummary(bodyFa);

  const body: ReactNode =
    foldable && !expanded && summary ? (
      <>
        <MixedFaJaText text={summary} />{' '}
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-expanded={false}
          data-scene-fold="more"
          className="mt-1 inline-flex min-h-11 items-center gap-1 rounded-md text-body font-bold text-ai transition-colors hover:text-ai-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        >
          {fa.curriculum.sceneShowMore}
          <ChevronDown aria-hidden className="size-4" />
        </button>
      </>
    ) : (
      <>
        <MixedFaJaText text={bodyFa} />
        {foldable ? (
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-expanded
            data-scene-fold="less"
            className="mt-1 inline-flex min-h-11 items-center gap-1 rounded-md text-body font-bold text-ai transition-colors hover:text-ai-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            {fa.curriculum.sceneShowLess}
            <ChevronUp aria-hidden className="size-4" />
          </button>
        ) : null}
      </>
    );

  return (
    <div className="rounded-md border border-ink-faint bg-surface-warm p-5" data-scene-intro>
      {/* the scene title (a mixed-direction line — the shared renderer) */}
      {titleFa ? (
        <p className="text-body font-bold text-ink">
          <MixedFaJaText text={titleFa} />
        </p>
      ) : null}
      {/* the explanation: text-body (16px — never small), the fa leading,
          RTL right-aligned by the document direction, breathing padding.
          ja-instruct (UI-03): an embedded kana pair (ぬ vs め…) keeps the
          17px JP floor — the distinction glyphs stay tellable apart. */}
      <p className="ja-instruct mt-2 text-body leading-[var(--leading-fa)] text-ink-soft" data-scene-intro-body>
        {body}
      </p>
    </div>
  );
}
