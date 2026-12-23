'use client';

/**
 * HANASO — the top navigation PROGRESS BAR (OFFLINE-FIRST CP-8,
 * 2026-12-23).
 *
 * The honest, dependency-free navigation feedback (G9 — the nav links set
 * `prefetch={false}` for the 1-core VPS, so navigations need visible
 * feedback):
 *  - ARMED by an internal LINK CLICK (a same-origin <a> with an app href —
 *    the App Router intercepts it into an RSC navigation) and COMPLETED by
 *    the pathname change (the navigation landed);
 *  - ANTI-FLASH: the bar renders only after the navigation is still in
 *    flight after ~150ms — a very fast request never flashes;
 *  - INDETERMINATE: the accent-indigo sliding stripe (unknown progress is
 *    never faked as a percentage);
 *  - SOFT FADE: completion fades the bar out (300ms), then unmounts;
 *  - NO INFINITE BAR: a 12-second cap — a dead network hands the truth to
 *    the route's own state (the offline shell / the honest error), never a
 *    spinner that never ends;
 *  - REDUCED MOTION: a static full-width line (the global zero-motion law);
 *  - zero libraries, zero router monkey-patching.
 */
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const ANTI_FLASH_MS = 150;
const FADE_MS = 300;
const MAX_BAR_MS = 12_000;

type BarPhase = 'hidden' | 'pending' | 'visible' | 'fading';

export function TopProgressBar() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<BarPhase>('hidden');
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const capTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (showTimer.current !== null) clearTimeout(showTimer.current);
    if (hideTimer.current !== null) clearTimeout(hideTimer.current);
    if (capTimer.current !== null) clearTimeout(capTimer.current);
    showTimer.current = null;
    hideTimer.current = null;
    capTimer.current = null;
  };

  /* The navigation LANDED (the pathname changed): fade out. */
  useEffect(() => {
    if (phase === 'pending' || phase === 'visible') {
      if (showTimer.current !== null) clearTimeout(showTimer.current);
      showTimer.current = null;
      setPhase('fading');
      hideTimer.current = setTimeout(() => setPhase('hidden'), FADE_MS);
    }
    /* Intentionally [pathname] only: the pathname IS the completion
     * signal — the timers guard the rest. */
    return clearTimers;
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as HTMLElement | null)?.closest?.('a');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return; /* external/anchor-only */
      /* An internal navigation is starting: arm the anti-flash window. */
      if (showTimer.current !== null) clearTimeout(showTimer.current);
      if (hideTimer.current !== null) clearTimeout(hideTimer.current);
      setPhase('pending');
      showTimer.current = setTimeout(() => {
        showTimer.current = null;
        setPhase('visible');
      }, ANTI_FLASH_MS);
      capTimer.current = setTimeout(() => {
        capTimer.current = null;
        /* the 12s cap — hand the truth to the route's own state. */
        setPhase('fading');
        hideTimer.current = setTimeout(() => setPhase('hidden'), FADE_MS);
      }, MAX_BAR_MS);
    };
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      clearTimers();
    };
  }, []);

  /* The ANTI-FLASH law: only VISIBLE and FADING render — a `pending`
   * navigation (under the ~150ms window) never flashes the bar. */
  if (phase !== 'visible' && phase !== 'fading') return null;

  return (
    <div
      aria-hidden
      data-nav-progress
      data-nav-progress-phase={phase}
      className={`nav-progress-fade fixed inset-x-0 top-0 z-[60] h-[3px] overflow-hidden ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="nav-progress-bar h-full w-2/5 rounded-full bg-gradient-to-l from-indigo via-indigo-deep to-indigo" />
    </div>
  );
}
