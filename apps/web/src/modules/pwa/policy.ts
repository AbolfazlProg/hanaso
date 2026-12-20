/**
 * HANASO — PWA UX policy (Phase-3 CP-1) — PURE, no React, no browser globals
 * beyond what the caller passes in (unit-testable in jsdom and node).
 *
 * Two laws:
 *  - The install suggestion is a QUIET offer, never a gate: only when the
 *    browser actually raised `beforeinstallprompt`, the app is not already
 *    standalone, the learner is online, the surface is a calm top-level page,
 *    and the learner did not dismiss it inside the cooldown window.
 *  - The version update is offered where it cannot cover a working control
 *    (never over a review session or an auth form); it is never applied
 *    without the learner's tap (the service worker waits by default).
 */

export const INSTALL_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
export const INSTALL_DISMISS_KEY = 'hanaso.pwa.installDismissedAt.v1';

/** Surfaces where an install offer would interrupt the learner's intent. */
const INSTALL_BLOCKED_PREFIXES = ['/auth', '/review', '/poc', '/preview', '/offline'];
/** Surfaces where an update bar would cover a working control. */
const UPDATE_BLOCKED_PREFIXES = ['/review', '/auth', '/poc', '/preview'];

export interface InstallOfferInput {
  /** The app already runs standalone (installed, display-mode standalone). */
  standalone: boolean;
  /** `beforeinstallprompt` was captured (the browser deems it installable). */
  hasPrompt: boolean;
  /** `navigator.onLine` at the moment of the decision. */
  online: boolean;
  pathname: string;
  /** The last dismissal timestamp from localStorage (null = never). */
  dismissedAt: number | null;
  now: number;
}

export function shouldOfferInstall(input: InstallOfferInput): boolean {
  if (input.standalone || !input.hasPrompt || !input.online) return false;
  if (isBlocked(input.pathname, INSTALL_BLOCKED_PREFIXES)) return false;
  if (input.dismissedAt !== null && input.now - input.dismissedAt < INSTALL_COOLDOWN_MS) return false;
  return true;
}

export function shouldOfferUpdate(waiting: boolean, pathname: string): boolean {
  if (!waiting) return false;
  return !isBlocked(pathname, UPDATE_BLOCKED_PREFIXES);
}

function isBlocked(pathname: string, prefixes: string[]): boolean {
  const path = pathname === '' ? '/' : pathname;
  return prefixes.some((p) => path === p || path.startsWith(`${p}/`));
}

/** `matchMedia('(display-mode: standalone)').matches || navigator.standalone === true`. */
export function isStandaloneDisplay(standaloneNavigator: boolean, mediaStandalone: boolean): boolean {
  return standaloneNavigator || mediaStandalone;
}

export function readInstallDismissedAt(storage: Pick<Storage, 'getItem'> | null): number | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(INSTALL_DISMISS_KEY);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

export function writeInstallDismissedAt(storage: Pick<Storage, 'setItem'> | null, now: number): void {
  if (!storage) return;
  try {
    storage.setItem(INSTALL_DISMISS_KEY, String(now));
  } catch {
    /* storage unavailable — the offer simply returns next session */
  }
}
