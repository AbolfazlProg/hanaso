'use client';

/**
 * HANASO — PWA client runtime (Phase-3 CP-1, 2026-12-21).
 *
 * App-wide, mounted once in the root layout:
 *  - registers `/sw.js` (production only) and watches for a waiting update;
 *  - captures `beforeinstallprompt` and offers installation through the
 *    QUIET policy (modules/pwa/policy.ts): a calm top-level surface, the
 *    learner online, not already standalone, not dismissed inside 7 days;
 *  - shows a small update bar when a new worker is waiting — applied ONLY by
 *    the learner's tap (SKIP_WAITING + reload), never behind their back;
 *  - never covers a review session or an auth form (policy law).
 */
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { RefreshCw, X } from 'lucide-react';

import { fa } from '@/messages/fa';
import {
  isStandaloneDisplay,
  readInstallDismissedAt,
  shouldOfferInstall,
  shouldOfferUpdate,
  writeInstallDismissedAt,
} from '@/modules/pwa/policy';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

const INSTALL_OFFER_DELAY_MS = 6000;
const INSTALL_REOFFER_DELAY_MS = 2500;

export function PwaClient() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [standalone, setStandalone] = useState(false);
  const [online, setOnline] = useState(true);
  const [hasPrompt, setHasPrompt] = useState(false);
  const [showInstall, setShowInstall] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);

  const installEventRef = useRef<BeforeInstallPromptEvent | null>(null);
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const reloadOnControllerRef = useRef(false);
  const offeredRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ---- registration + lifecycle listeners (once) ---- */
  useEffect(() => {
    setReady(true);
    setStandalone(
      isStandaloneDisplay(
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone),
        typeof window.matchMedia === 'function' ? window.matchMedia('(display-mode: standalone)').matches : false,
      ),
    );
    setOnline(navigator.onLine);

    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      installEventRef.current = event as BeforeInstallPromptEvent;
      setHasPrompt(true);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    const onControllerChange = () => {
      if (reloadOnControllerRef.current) window.location.reload();
    };
    if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);

    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => {
          registrationRef.current = reg;
          if (reg.waiting && navigator.serviceWorker.controller) setShowUpdate(true);
          reg.addEventListener('updatefound', () => {
            const worker = reg.installing;
            if (!worker) return;
            worker.addEventListener('statechange', () => {
              if (worker.state === 'installed' && navigator.serviceWorker.controller) setShowUpdate(true);
            });
          });
        })
        .catch(() => {
          /* no SW support / registration refused — the app stays an ordinary website */
        });
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      if ('serviceWorker' in navigator)
        navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  /* ---- the install offer (policy + delay) ---- */
  useEffect(() => {
    if (!ready) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (showInstall) return;
    const standaloneNow = standalone;
    const dismissAt = readInstallDismissedAt(
      typeof window !== 'undefined' && window.localStorage ? window.localStorage : null,
    );
    const allowed = shouldOfferInstall({
      standalone: standaloneNow,
      hasPrompt,
      online,
      pathname: pathname ?? '/',
      dismissedAt: dismissAt,
      now: Date.now(),
    });
    if (!allowed) {
      setShowInstall(false);
      return;
    }
    const delay = offeredRef.current ? INSTALL_REOFFER_DELAY_MS : INSTALL_OFFER_DELAY_MS;
    timerRef.current = setTimeout(() => {
      offeredRef.current = true;
      setShowInstall(true);
    }, delay);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [ready, hasPrompt, online, pathname, standalone, showInstall]);

  const acceptInstall = async () => {
    const event = installEventRef.current;
    if (!event) return;
    try {
      await event.prompt();
      await event.userChoice;
    } catch {
      /* the browser refused (already installed / policy) — no harm done */
    }
    installEventRef.current = null;
    setHasPrompt(false);
    setShowInstall(false);
  };

  const dismissInstall = () => {
    writeInstallDismissedAt(window.localStorage, Date.now());
    setShowInstall(false);
  };

  const applyUpdate = () => {
    reloadOnControllerRef.current = true;
    const reg = registrationRef.current;
    if (reg?.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    else window.location.reload();
  };

  const deferUpdate = () => setShowUpdate(false);

  if (!ready) return null;

  return (
    <>
      {showUpdate && shouldOfferUpdate(true, pathname ?? '/') ? (
        <section
          role="status"
          aria-live="polite"
          data-pwa-update-bar
          className="fixed inset-x-0 bottom-[calc(var(--bottom-nav-reserve)+0.5rem)] z-40 mx-auto flex w-[calc(100%-2rem)] max-w-md items-center gap-3 rounded-md border-2 border-indigo bg-paper p-3 shadow-raised md:bottom-6"
        >
          <RefreshCw aria-hidden className="size-5 shrink-0 text-indigo" />
          <p className="min-w-0 flex-1 text-small font-bold text-ink">{fa.pwa.updateTitle}</p>
          <button
            type="button"
            onClick={applyUpdate}
            className="min-h-11 shrink-0 rounded-md bg-indigo px-3 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            {fa.pwa.updateCta}
          </button>
          <button
            type="button"
            onClick={deferUpdate}
            aria-label={fa.pwa.later}
            className="grid size-9 shrink-0 place-items-center rounded-md text-ink-soft transition-colors hover:bg-surface-warm hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            <X aria-hidden className="size-4" />
          </button>
        </section>
      ) : null}

      {showInstall ? (
        <section
          role="status"
          aria-live="polite"
          data-pwa-install-offer
          className="fixed inset-x-0 bottom-[calc(var(--bottom-nav-reserve)+0.5rem)] z-40 mx-auto flex w-[calc(100%-2rem)] max-w-md items-center gap-3 rounded-md border-2 border-indigo bg-paper p-3 shadow-raised md:bottom-6"
        >
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-md bg-indigo text-h3 font-black text-paper"
          >
            は
          </span>
          <p className="min-w-0 flex-1 text-small font-bold text-ink">
            {fa.pwa.installTitle}
            <span className="mt-0.5 block text-caption font-normal text-ink-soft">{fa.pwa.installBody}</span>
          </p>
          <button
            type="button"
            onClick={() => void acceptInstall()}
            className="min-h-11 shrink-0 rounded-md bg-indigo px-3 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            {fa.pwa.installCta}
          </button>
          <button
            type="button"
            onClick={dismissInstall}
            aria-label={fa.pwa.later}
            className="grid size-9 shrink-0 place-items-center rounded-md text-ink-soft transition-colors hover:bg-surface-warm hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            <X aria-hidden className="size-4" />
          </button>
        </section>
      ) : null}
    </>
  );
}
