'use client';

/**
 * HANASO — the BACK navigator (OFFLINE-FIRST CP-5): seeds the boundary
 * guard on every pathname change and applies the back law on every
 * popstate (back press). Renders the exit-hint toast.
 *
 * Mounted ONCE in the root layout. Never a logout (zero session calls);
 * never a loop (one guard per press, the inward target always differs,
 * the exit sequence only inside the window).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { fa } from '@/messages/fa';
import {
  BACK_EXIT_HINT_EVENT,
  BACK_EXIT_WINDOW_MS,
  BACK_GUARD_MARKER,
  decideBack,
  dirtyBackFormMessage,
} from '@/modules/nav/back-coordinator';

export function BackNavigator() {
  const router = useRouter();
  const pathname = usePathname();
  const [hint, setHint] = useState(false);
  const hintAtRef = useRef(0);
  const dirtyConfirmedRef = useRef(false);

  /** Seed the guard: a copy of the current Next state + the marker, same
   * URL — the next back press pops it and lands on THIS page (a same-URL
   * no-op for Next — the page and its forms never unmount). */
  const seedGuard = useCallback(() => {
    try {
      const state = { ...((window.history.state as object | null) ?? {}), [BACK_GUARD_MARKER]: 1 };
      window.history.pushState(state, '', window.location.href);
    } catch {
      /* a refused pushState (rare) — the back falls through to the raw
       * history; the exit law degrades honestly */
    }
  }, []);

  /* Seed (or re-seed) on every pathname change — exactly one guard on top
   * at any moment (the marker check prevents stacking). */
  useEffect(() => {
    const state = window.history.state as { [BACK_GUARD_MARKER]?: unknown } | null;
    if (state?.[BACK_GUARD_MARKER] !== 1) seedGuard();
  }, [pathname, seedGuard]);

  useEffect(() => {
    const onPopState = () => {
      /* The guard pops land on the SAME URL — Next does not unmount the
       * page, so a half-filled form is still in the DOM, intact. */
      const decision = decideBack({
        pathname: window.location.pathname,
        dirtyForm: dirtyBackFormMessage(document) !== null,
        dirtyConfirmed: dirtyConfirmedRef.current,
        exitWindowActive: Date.now() - hintAtRef.current < BACK_EXIT_WINDOW_MS,
      });

      if (decision.action === 'ignore') return;

      if (decision.blockedByForm) {
        if (!window.confirm(fa.nav.backUnsavedConfirm)) {
          /* declined: stay on the page — re-seed the guard, nothing lost. */
          dirtyConfirmedRef.current = false;
          seedGuard();
          return;
        }
        dirtyConfirmedRef.current = true;
      }

      if (decision.exitNow) {
        /* The confirmed second back: jump to the history's FIRST entry,
         * then step out — in an installed PWA this closes the app (the
         * environment-conditional exit); in a browser tab it leaves the
         * app's history. The guard is NOT re-seeded. */
        try {
          window.history.go(1 - window.history.length);
          window.setTimeout(() => window.history.back(), 120);
        } catch {
          window.history.back();
        }
        return;
      }

      /* The interception: re-seed the guard (never an accidental exit),
       * then step inward or show the exit hint. The push is DEFERRED — a
       * synchronous router.push inside a popstate handler is swallowed by
       * Next's own in-flight popstate transition. */
      seedGuard();
      if (decision.target) {
        dirtyConfirmedRef.current = false;
        const target = decision.target;
        window.setTimeout(() => router.push(target), 0);
        return;
      }
      if (decision.exitHint) {
        hintAtRef.current = Date.now();
        setHint(true);
        try {
          window.dispatchEvent(new CustomEvent(BACK_EXIT_HINT_EVENT));
        } catch {
          /* no CustomEvent — the visible toast still shows */
        }
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, [router, seedGuard]);

  useEffect(() => {
    if (!hint) return;
    const t = setTimeout(() => setHint(false), BACK_EXIT_WINDOW_MS + 200);
    return () => clearTimeout(t);
  }, [hint]);

  if (!hint) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      data-back-exit-hint
      className="fixed inset-x-0 bottom-nav-safe z-50 mx-auto mb-4 w-fit rounded-full border border-ink-faint bg-ink px-5 py-2.5 text-small font-bold text-paper shadow-card"
    >
      {fa.nav.backExitHint}
    </div>
  );
}
