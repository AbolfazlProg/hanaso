import type { ReactNode } from 'react';

/**
 * THE SHARED REVIEW PAGE SHELL (owner mission 2026-12-11, §۳ «یکسان‌سازی
 * کامل رابط مرور»): one page layout for every review surface.
 *
 * The old pages each carried their own title block; the session is about the
 * card, so the shell gives the whole viewport to the runner (which owns its
 * compact counter row + card + four rating buttons). No title, no per-surface
 * chrome — the counter rides the runner's `SessionHeader` in the corner.
 *
 * The height is the real viewport minus the site nav (3.625rem); the single
 * 1fr row gives the runner a definite height so the card stage can fill the
 * free space and the rating row stays on screen (the first agent's card
 * geometry contract, preserved).
 *
 * PRE-RELEASE 2026-12-19 (mobile layout fix): the mobile bottom padding
 * reserves EXACTLY the fixed bottom tab bar (4rem) plus the device safe
 * area — no dead band between the rating buttons and the navigation, and no
 * overlap on notch devices. Desktop (md) keeps its compact 1.5rem.
 */
export function ReviewPageShell({ children }: { children: ReactNode }) {
  return (
    <main
      className="mx-auto grid h-[calc(100dvh-3.625rem)] w-full max-w-2xl grid-rows-[1fr] gap-y-1 px-4 pb-[calc(4rem+env(safe-area-inset-bottom))] pt-3 sm:pt-4 md:pb-6"
      data-review-page
    >
      {children}
    </main>
  );
}
