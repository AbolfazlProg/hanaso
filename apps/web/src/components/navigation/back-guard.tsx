'use client';

/**
 * HANASO — the mobile back-button law (OFFLINE-FIRST CP-5, 2026-12-23).
 *
 * The Android hardware back must behave like a professional app:
 *  - on an INTERNAL page it goes ONE step back in the app — and when the
 *    page was reached DIRECTLY (a deep link, the installed PWA's start, a
 *    reload) there is no in-app history, so the back lands on the page's
 *    PARENT ROUTE (card → hub, station → map, settings sub → settings,
 *    lesson → its map) — never an unexplained site exit;
 *  - on HOME the FIRST back shows the quiet toast «برای خروج دوباره
 *    بازگشت را بزنید»; a SECOND back within ~2s allows the exit (the
 *    standalone app closes / the browser tab does its own default — never
 *    force-closed);
 *  - BACK NEVER LOGS OUT: nothing here touches cookies, sessions or the
 *    account — only navigation. The walk/review state itself is anchored
 *    server-side (resume anchors) + locally (snapshots, the pending
 *    queue), so a back never silently loses half-done work.
 *
 * Mechanics (the controlled History-API pattern, no traps): on a FRESH
 * document load of an internal page the guard pushes ONE sentinel entry
 * (same URL) — the hardware back consumes it (popstate), the guard then
 * soft-navigates to the parent. In-app soft navigations carry real
 * history, so the default back just works (the guard does nothing). The
 * fresh-load detection is the component's own first mount on a document:
 * a module-level flag distinguishes "new document" (direct entry / reload
 * → the sentinel applies) from an in-app soft navigation (default back).
 */
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { fa } from '@/messages/fa';
import { notify } from '@/lib/toast';

/** The parent-route law (the task's mapping — the app's real surfaces). */
export function parentRouteOf(pathname: string): string | null {
  /* a station → its chapter map */
  const station = pathname.match(/^\/learn\/([^/]+)\/journey\/([^/]+)/);
  if (station) return `/learn/${station[1]}/journey`;
  if (/^\/learn\/([^/]+)\/journey\/?$/.test(pathname)) return '/learn';
  if (pathname === '/learn') return '/';
  /* review runners + the offline session → the hub */
  if (/^\/review\/[^/]+\/?/.test(pathname) && pathname !== '/review') return '/review';
  if (pathname === '/review') return '/';
  /* settings sub-pages → settings main */
  if (/^\/settings\/.+/.test(pathname)) return '/settings';
  if (pathname === '/settings') return '/';
  if (pathname === '/library' || pathname === '/stats') return '/';
  if (pathname === '/profile') return '/settings';
  if (/^\/auth\/.+/.test(pathname)) return '/';
  if (pathname === '/offline') return '/';
  /* POC/preview surfaces → home */
  if (/^\/(poc|preview)/.test(pathname)) return '/';
  return null;
}

const EXIT_TOAST_WINDOW_MS = 2000;
const EXIT_TOAST_ID = 'hanaso-exit-toast';

/** The module-level document-freshness flag (one document = one mount cycle). */
let freshDocument = true;
/** The pending sentinel state: 'parent' (redirect target) | 'exit' | null. */
let sentinel: { kind: 'parent'; to: string } | { kind: 'exit' } | null = null;
let lastExitPromptAt = 0;

/** Atomically take the pending sentinel (a function boundary the minifier
 * cannot fold into an adjacent property read — an inline `sentinel = null`
 * next to `sentinel.kind` miscompiles to reading `.kind` of null). */
function takeSentinel(): { kind: 'parent'; to: string } | { kind: 'exit' } | null {
  const pending = sentinel;
  sentinel = null;
  return pending;
}

function pushSentinel(entry: { kind: 'parent'; to: string } | { kind: 'exit' }): void {
  sentinel = entry;
  try {
    window.history.pushState({ ...(window.history.state ?? {}), hanasoBackGuard: true }, '', window.location.href);
  } catch {
    sentinel = null; /* the environment refuses — the default back stands */
  }
}

export function BackGuard() {
  const pathname = usePathname() ?? '/';
  const router = useRouter();
  const wiredRef = useRef(false);

  /* the popstate listener — once per document */
  useEffect(() => {
    if (wiredRef.current) return;
    wiredRef.current = true;

    const onPopState = () => {
      const pending = takeSentinel();
      if (!pending) return; /* a real in-app back — Next handles it */
      if (pending.kind === 'parent') {
        /* the direct-entry back: land on the parent route. DEFERRED past
         * Next's own popstate processing (the router re-syncs the same-URL
         * popstate asynchronously — a synchronous push gets overridden). */
        window.setTimeout(() => {
          router.push(pending.to);
        }, 120);
        return;
      }
      /* the home exit guard: the first press prompts; the second within
       * the window allows the exit; a later press starts over. */
      const now = Date.now();
      if (now - lastExitPromptAt > EXIT_TOAST_WINDOW_MS) {
        lastExitPromptAt = now;
        /* the app's ONE toast door (the Phase-3 CP-5 law — a direct sonner
         * import would ride a duplicated module store and never render). */
        notify('info', fa.navigation.exitToast, { id: EXIT_TOAST_ID, duration: EXIT_TOAST_WINDOW_MS });
        pushSentinel({ kind: 'exit' }); /* re-arm for the possible second press */
        return;
      }
      /* the second press inside the window: ALLOW the exit — no re-arm.
       * In the standalone app the hardware back now leaves the app; in a
       * normal tab the browser's own previous page loads — the default
       * behavior, respected (never force-closed by us). */
      window.history.back();
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      sentinel = null;
    };
  }, [router]);

  /* per-pathname arming */
  useEffect(() => {
    if (freshDocument) {
      freshDocument = false;
      /* A direct entry / reload: no in-app history exists for THIS page. */
      if (pathname === '/') {
        lastExitPromptAt = 0;
        pushSentinel({ kind: 'exit' });
      } else {
        const parent = parentRouteOf(pathname);
        if (parent) pushSentinel({ kind: 'parent', to: parent });
      }
      return;
    }
    /* An in-app soft navigation: the real history carries the back — but
     * a lingering exit sentinel must not misfire on an internal page. */
    if (sentinel?.kind === 'exit' && pathname !== '/') sentinel = null;
  }, [pathname]);

  return null;
}

/** Test helpers — reset the document-level module state. */
export function resetBackGuardForTests(): void {
  freshDocument = true;
  sentinel = null;
  lastExitPromptAt = 0;
}

/** Test helper — the pending sentinel (introspection). */
export function pendingSentinelForTests(): { kind: string; to?: string } | null {
  return sentinel ? { kind: sentinel.kind, ...(sentinel.kind === 'parent' ? { to: sentinel.to } : {}) } : null;
}
