import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import type { ReactNode } from 'react';

import { Providers } from '@/components/providers';
import { Toaster } from '@/components/ui/toast';
import { NotificationHost } from '@/components/notifications/notification-host';
import { PwaClient } from '@/components/pwa/pwa-client';
import { OfflineAutoEngine } from '@/components/offline/offline-auto';
import { LessonPreloader } from '@/components/offline/lesson-preloader';
import { BackNavigator } from '@/components/nav/back-navigator';
import { TopProgressBar } from '@/components/loading/top-progress';
import { AppearanceScript } from '@/components/appearance/appearance-script';
import { AppearanceSync } from '@/components/appearance/appearance-sync';
import { CommandPalette } from '@/components/shortcuts/command-palette';
import { BackToTop } from '@/components/back-to-top';
import { ReportBug } from '@/components/report-bug';
import { KeyboardGoto } from '@/components/shortcuts/keyboard-goto';
import { LearnerIdBootstrap } from '@/lib/learner/bootstrap';
import { LearnerJaProvider } from '@/components/patterns/learner-ja-provider';
import { getRubyTransportModel } from '@/modules/curriculum/knowledge/learner-ja-server';
import { buildSharePreviewMetadata } from '@/modules/share/preview';
import { notoSerifJP, vazirmatn, zenkaku } from '@/styles/fonts';
import '@/styles/globals.css';

export async function generateMetadata(): Promise<Metadata> {
  /* PROD-BUGS CP1 — the per-messenger share preview: the crawler's own
   * User-Agent decides SERVER-SIDE what each family actually renders —
   * TelegramBot/X → the animated GIF as og:image (Telegram animates the
   * preview only when the image meta itself points at a GIF; the previous
   * og:video bet did not animate in the real client), everyone else → the
   * static 1200×630 card (+ the mp4 as og:video for the consumers that
   * honor it, e.g. Discord). All asset URLs carry `?v=` so every messenger
   * that cached the OLD preview re-fetches. The law itself lives in
   * modules/share/preview.ts (unit-pinned); the two force-static offline
   * shells get headers() = empty → the safe static family. */
  const headerList = await headers();
  const share = buildSharePreviewMetadata(headerList.get('user-agent'));

  return {
    title: 'هاناسو — HANASO',
    description: 'وب‌سایت آموزش زبان ژاپنی برای فارسی‌زبانان — مکالمه‌محور و مبتنی بر FSRS',
    applicationName: 'هاناسو',
    metadataBase: new URL('https://hanaso.ir'),
    ...share,
    /* PHASE-3 CP-1 — the PWA surface: manifest + icons + standalone display. */
    manifest: '/manifest.webmanifest',
    icons: {
      icon: [
        { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icons/favicon-16.png', sizes: '16x16', type: 'image/png' },
        /* CP6 — the ADAPTIVE favicon: the SVG asks the browser's own
         * prefers-color-scheme (the tab strip follows the browser/OS theme —
         * undetectable from page code), navy glyph on light strips, cream on
         * dark. Browsers without SVG favicons fall back to the PNGs above. */
        { url: '/icons/favicon-adaptive.svg', type: 'image/svg+xml', sizes: 'any' },
        { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: '/icons/apple-180.png',
    },
    appleWebApp: { capable: true, statusBarStyle: 'default', title: 'هاناسو' },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover' /* iOS safe-area insets for the bottom tab bar */,
  themeColor: '#173049',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} ${zenkaku.variable} ${notoSerifJP.variable}`}>
      <head>
        {/* PHASE-3 CP-3 — theme/font/motion apply BEFORE the first paint (no
            flash); the same keys are written by the settings + sync. */}
        <AppearanceScript />
      </head>
      <body>
        {/* DirectionProvider dir="rtl" — الزامی برای رفتار درست Radix در RTL (spike M0-06) */}
        <Providers>
          {/* TASK-LEARNING-08 (WP-5/#109): stable per-browser learner id — every
              RSC render / API call after the first visit keys progress to it. */}
          <LearnerIdBootstrap />
          {/* SMART-RUBY §۲ — the learner-aware furigana law mounts app-wide:
              the compact ruby transport (course data, RSC prop) + the
              per-learner view fetched once per session by the provider. */}
          <LearnerJaProvider model={getRubyTransportModel()}>{children}</LearnerJaProvider>
          <PwaClient />
          <AppearanceSync />
          {/* FINAL-UX CP-6 — auto-prepare + auto-sync (mode-gated). */}
          <OfflineAutoEngine />
          <LessonPreloader />
          {/* OFFLINE-FIRST CP-5 — the mobile back law: internal back steps
              inward, home runs the double-back exit, NEVER a logout, the
              History API controlled (no loops). */}
          <BackNavigator />
          {/* OFFLINE-FIRST CP-8 — the top navigation progress bar (the
              prefetch={false} nav links' visible feedback). */}
          <TopProgressBar />
          {/* PHASE-3 CP-4 — global goto shortcuts + the command palette */}
          <KeyboardGoto />
          <CommandPalette />
          {/* PHASE-3 CP-5 — interactions: back-to-top + the report door */}
          <BackToTop />
          <ReportBug />
          <Toaster />
          {/* POST-RELEASE CP13 — the ONE in-app notification surface (the
              product's branded voice; mounted once, nothing else renders
              notifications). */}
          <NotificationHost />
        </Providers>
      </body>
    </html>
  );
}
