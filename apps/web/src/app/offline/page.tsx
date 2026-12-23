/**
 * /offline — the PWA offline shell + the OFFLINE HUB (OFFLINE-FIRST CP-1,
 * 2026-12-23).
 *
 * Precached by the service worker at install and served when a same-origin
 * navigation fails while the device is offline (never a fake success: an API
 * outage online still shows the real error). The page stays deliberately
 * STATIC — no auth, no stores, no dynamic data — so it renders identically
 * from the cache. The hub ISLAND (a client component) then reads the LOCAL
 * truth from IndexedDB: the pre-downloaded lessons, the prepared review deck,
 * and the pending sync count — the offline home shows the learner exactly
 * what works right now, with honest notes for everything that needs the
 * server.
 */
import type { Metadata } from 'next';

import { fa } from '@/messages/fa';
import { OfflineRetryButton } from './retry-button';
import { OfflineHub } from './offline-hub';
import { OfflineModeSettings } from '@/app/settings/offline-mode-settings';
import { ConnectionStatusDot } from '@/components/connection/status-dot';

export const metadata: Metadata = {
  title: `${fa.pwa.offlineTitle} — هاناسو`,
  description: fa.pwa.offlineBody,
};

export default function OfflinePage() {
  return (
    <main className="flex min-h-dvh w-full flex-col items-center gap-4 bg-paper px-6 pb-nav-safe pt-10 text-center">
      <span aria-hidden className="grid size-16 place-items-center rounded-2xl bg-indigo text-h1 font-black text-paper">
        は
      </span>
      <h1 className="flex items-center gap-2 text-h2 font-black text-indigo">
        {fa.pwa.offlineTitle}
        {/* OFFLINE-FIRST CP-4 — the offline home carries the connection truth
            too: grey = no network, red = the server unreachable (the browser
            IS online), amber = reconnecting / events awaiting sync. The
            accessible label names the exact condition. */}
        <ConnectionStatusDot />
      </h1>
      <p className="max-w-md text-body leading-[var(--leading-fa)] text-ink-soft">{fa.pwa.offlineBody}</p>
      {/* CP-1: the offline home's LOCAL truth — lessons, review deck, pending
          sync (from IndexedDB, never a server call). */}
      <OfflineHub />
      {/* CP-2: the mode door ON the offline hub — the ONE surface guaranteed
          reachable with no network (the settings/review pages are dynamic).
          Changing the mode here is safe by the CP-2 door law: the local truth
          applies instantly; the server copy records a pending flush and lands
          on the next online pass. */}
      <OfflineModeSettings />
      <p className="max-w-md text-small leading-[var(--leading-fa)] text-ink-faint">{fa.pwa.offlineReviewHint}</p>
      <OfflineRetryButton />
    </main>
  );
}
