'use client';

/**
 * HANASO — the shared copy/share button for educational cards (Phase-3 CP-5).
 *
 * Sits on every review card's BACK (vocab / kana / kanji / grammar / idiom):
 * the OS share sheet when available, a readable clipboard copy (reading +
 * meaning included — never a bare glyph) otherwise. `data-no-flip` keeps the
 * tap from flipping the card back.
 */
import { Share2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { shareContent, type ShareContent } from '@/lib/share';
import { notify } from '@/lib/toast';
import { hapticFeedback } from '@/lib/haptics';

export function CardShareButton({ content, className = '' }: { content: ShareContent; className?: string }) {
  return (
    <button
      type="button"
      aria-label={fa.interact.shareLabel}
      title={fa.interact.shareLabel}
      data-no-flip
      data-card-share
      onClick={() => {
        void shareContent(content).then((outcome) => {
          if (outcome === 'copied') {
            hapticFeedback('light');
            notify('success', fa.interact.copied);
          } else if (outcome === 'failed') {
            notify('error', fa.interact.copyFailed);
          }
          /* 'shared' — the OS sheet already showed its own confirmation */
        });
      }}
      className={[
        'grid size-8 shrink-0 place-items-center rounded-md border border-ink-faint/50 text-ink-soft',
        'transition-colors hover:border-indigo hover:text-indigo',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
        className,
      ].join(' ')}
    >
      <Share2 aria-hidden className="size-4" />
    </button>
  );
}
