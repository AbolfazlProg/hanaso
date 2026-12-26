import type { Metadata, Viewport } from 'next';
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
import { notoSerifJP, vazirmatn, zenkaku } from '@/styles/fonts';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'هاناسو — HANASO',
  description: 'وب‌سایت آموزش زبان ژاپنی برای فارسی‌زبانان — مکالمه‌محور و مبتنی بر FSRS',
  applicationName: 'هاناسو',
  /* PROD-REMAINING CP25 — the professional link preview: Open Graph +
   * Twitter Card with the dedicated 1200×630 brand image.
   * ACCOUNT-SECURITY CP11 — the ANIMATED share preview: the composed frame
   * (og-animated-frame.png — the animation's end state, a NEW url so
   * messengers' cached stale previews are busted) + og:video carrying
   * og-animated.mp4 (h264/yuv420p, no audio, ≤1.5MB — Telegram + Discord
   * render it as a looping animated preview) + the dedicated GIF as the
   * Twitter image (X animates GIFs in the timeline). Static fallbacks: any
   * messenger without og:video shows og:image — the composed brand card. */
  openGraph: {
    title: 'هاناسو — HANASO',
    description: 'یادگیری زبان ژاپنی، مکالمه‌محور و بر پایهٔ سیستم مرور هوشمند FSRS.',
    url: 'https://hanaso.ir',
    siteName: 'هاناسو',
    images: [
      {
        url: 'https://hanaso.ir/brand/og-animated-frame.png',
        width: 1200,
        height: 630,
        alt: 'هاناسو — آموزش مکالمه‌محور زبان ژاپنی برای فارسی‌زبانان',
      },
    ],
    videos: [
      {
        url: 'https://hanaso.ir/brand/og-animated.mp4',
        secureUrl: 'https://hanaso.ir/brand/og-animated.mp4',
        type: 'video/mp4',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'هاناسو — HANASO',
    description: 'یادگیری زبان ژاپنی، مکالمه‌محور و بر پایهٔ سیستم مرور هوشمند FSRS.',
    /* CP11 — the dedicated GIF (480px, 12fps, infinite loop): X renders
     * twitter:image GIFs as animated cards; every other consumer falls
     * back to the og:image composed frame. */
    images: ['https://hanaso.ir/brand/og-animated.gif'],
  },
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
