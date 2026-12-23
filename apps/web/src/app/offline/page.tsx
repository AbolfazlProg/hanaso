/**
 * /offline — the PWA offline shell (Phase-3 CP-1, 2026-12-21; OFFLINE-FIRST
 * CP-1, 2026-12-23 — the prepared-sections home).
 *
 * Precached by the service worker at install and served when a
 * same-origin navigation fails while the device is offline (never a fake
 * success: an API outage online still shows the real error). The shell is
 * deliberately static — no auth, no stores, no server data — so it renders
 * identically from the cache; the LOCAL sections (prepared lessons, review
 * deck, pending sync, account marker) render client-side from IndexedDB /
 * localStorage only, never pretending live server data exists.
 */
import type { Metadata } from 'next';

import { fa } from '@/messages/fa';
import { OfflineRetryButton } from './retry-button';
import { OfflineHomeSections } from './offline-home-sections';

export const metadata: Metadata = {
  title: `${fa.pwa.offlineTitle} — هاناسو`,
  description: fa.pwa.offlineBody,
};

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col items-center gap-4 bg-paper px-6 pb-nav-safe pt-10 text-center">
      <span aria-hidden className="grid size-16 place-items-center rounded-2xl bg-indigo text-h1 font-black text-paper">
        は
      </span>
      <h1 className="text-h2 font-black text-indigo">{fa.pwa.offlineTitle}</h1>
      <p className="max-w-md text-body leading-[var(--leading-fa)] text-ink-soft">{fa.pwa.offlineBody}</p>
      <OfflineRetryButton />
      {/* OFFLINE-FIRST CP-1 — what honestly works offline, from local data. */}
      <OfflineHomeSections />
    </main>
  );
}
