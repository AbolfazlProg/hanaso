'use client';

/**
 * HANASO — back to top (Phase-3 CP-5).
 *
 * A quiet floating button that appears only after real scrolling (600px),
 * on the end edge, ABOVE the mobile bottom nav (the same reservation law as
 * the install/update banners) — and never on non-scrolling surfaces (the
 * review session's fixed-height stage never scrolls the document).
 */
import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

import { fa } from '@/messages/fa';
import { prefersReducedMotion } from '@/lib/appearance/motion';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label={fa.interact.backToTop}
      title={fa.interact.backToTop}
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
      data-back-to-top
      className="fixed bottom-[calc(var(--bottom-nav-reserve)+0.5rem)] end-4 z-30 grid size-11 place-items-center rounded-full border border-ink-faint bg-paper text-ink-soft shadow-card transition-colors hover:border-indigo hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:bottom-6"
    >
      <ChevronUp aria-hidden className="size-5" />
    </button>
  );
}
