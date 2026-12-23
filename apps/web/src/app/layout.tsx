import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { Providers } from '@/components/providers';
import { Toaster } from '@/components/ui/toast';
import { PwaClient } from '@/components/pwa/pwa-client';
import { OfflineAutoEngine } from '@/components/offline/offline-auto';
import { OfflineAccountSync } from '@/components/offline/offline-account-sync';
import { BackGuard } from '@/components/navigation/back-guard';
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
  description: 'وب‌سایت آموزش زبان ژاپنی برای فارسی‌زبانان — مکالمه‌محور و مبتنی بر FSRS (در حال ساخت)',
  applicationName: 'هاناسو',
  /* PHASE-3 CP-1 — the PWA surface: manifest + icons + standalone display. */
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/favicon-16.png', sizes: '16x16', type: 'image/png' },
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
          {/* OFFLINE-FIRST CP-1 — the non-sensitive offline account marker
              (scopes the offline stores; never a token or secret). */}
          <OfflineAccountSync />
          {/* OFFLINE-FIRST CP-5 — the mobile back-button law (parent-route
              fallbacks + the double-back exit; NEVER logout). */}
          <BackGuard />
          {/* PHASE-3 CP-4 — global goto shortcuts + the command palette */}
          <KeyboardGoto />
          <CommandPalette />
          {/* PHASE-3 CP-5 — interactions: back-to-top + the report door */}
          <BackToTop />
          <ReportBug />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
