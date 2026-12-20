/**
 * /offline — the PWA offline shell (Phase-3 CP-1, 2026-12-21).
 *
 * Precached by the service worker at install and served ONLY when a
 * same-origin navigation fails while the device is offline (never a fake
 * success: an API outage online still shows the real error). The page is
 * deliberately static — no auth, no stores, no dynamic data — so it renders
 * identically from the cache.
 */
import type { Metadata } from 'next';

import { fa } from '@/messages/fa';
import { OfflineRetryButton } from './retry-button';

export const metadata: Metadata = {
  title: `${fa.pwa.offlineTitle} — هاناسو`,
  description: fa.pwa.offlineBody,
};

export default function OfflinePage() {
  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center gap-4 bg-paper px-6 pb-nav-safe text-center">
      <span aria-hidden className="grid size-16 place-items-center rounded-2xl bg-indigo text-h1 font-black text-paper">
        は
      </span>
      <h1 className="text-h2 font-black text-indigo">{fa.pwa.offlineTitle}</h1>
      <p className="max-w-md text-body leading-[var(--leading-fa)] text-ink-soft">{fa.pwa.offlineBody}</p>
      <p className="max-w-md text-small leading-[var(--leading-fa)] text-ink-faint">{fa.pwa.offlineReviewHint}</p>
      <OfflineRetryButton />
    </main>
  );
}
