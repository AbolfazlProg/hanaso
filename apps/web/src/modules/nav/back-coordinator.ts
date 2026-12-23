/**
 * HANASO — the mobile BACK coordinator (OFFLINE-FIRST CP-5, 2026-12-23).
 *
 * G6 (zero back handling) closed with the always-on-top boundary guard:
 *
 *  - A GUARD entry (a copy of the current Next history state + the
 *    `__hanasoGuard` marker, SAME URL) is seeded on every pathname change.
 *    The guard is invisible to the learner and harmless to Next's own
 *    popstate handling (its state is a valid Next state with the same
 *    tree/URL — a no-op render).
 *  - EVERY hardware/browser back press pops the guard and lands on the
 *    SAME page (same URL → Next does not unmount anything — a half-filled
 *    form's DOM survives by construction). The coordinator then applies
 *    THE BACK LAW (the task's table — the back IS the inward step):
 *      · a half-filled form (password/textarea) is asked first;
 *      · /review/<category> → /review  (review card ← review page);
 *      · /learn/<chapter>/journey/<station> → /learn  (station ← the
 *        learning path);
 *      · /settings/<inner> → /settings  (inner settings ← settings home);
 *      · any other non-home surface → / (the never-exit fallback);
 *      · HOME: the double-back exit — the first back shows «برای خروج
 *        دوباره بازگشت را بزنید» (~2s window); the second back inside
 *        the window jumps to the history's first entry and exits (the
 *        installed-PWA close; the environment-conditional exit the task
 *        describes).
 *  - NEVER a logout: the coordinator makes zero session/API calls — back
 *    can never end a session (the v47 logout illusion stays fixed).
 *  - No loops: the guard is re-seeded exactly once per back press, the
 *    inward target always differs from the current path, and the exit
 *    sequence only runs inside the exit window.
 */
export const BACK_GUARD_MARKER = '__hanasoGuard';
export const BACK_EXIT_HINT_EVENT = 'hanaso:back-exit-hint';
export const BACK_EXIT_WINDOW_MS = 2_000;

/** The back-law routing table (the task's three laws + the fallback). */
export function internalBackTarget(pathname: string): string | null {
  /* review card ← review page: every category session + the offline shell */
  if (/^\/review\/.+/.test(pathname)) return '/review';
  /* station ← learning path (NOT /learn/offline — that shell owns its own
   * back door to the offline hub) */
  if (/^\/learn\/[^/]+\/journey\/.+/.test(pathname)) return '/learn';
  /* inner settings ← settings home */
  if (/^\/settings\/.+/.test(pathname)) return '/settings';
  /* any other non-home surface: step to home rather than exit */
  if (pathname !== '/' && pathname !== '') return '/';
  return null; /* home itself: the double-back exit owns it */
}

export function isHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '';
}

/** A half-filled form warns before the back loses it (passwords + prose). */
export function dirtyBackFormMessage(doc: {
  querySelectorAll(
    selector: string,
  ): ArrayLike<{ querySelectorAll(selector: string): ArrayLike<HTMLInputElement | HTMLTextAreaElement> }>;
}): string | null {
  for (const form of Array.from(doc.querySelectorAll('form'))) {
    const fields = Array.from(form.querySelectorAll('input[type=password], textarea'));
    for (const el of fields) {
      if (el.value.trim().length > 0) {
        return 'hanaso.back.unsaved';
      }
    }
  }
  return null;
}

export interface BackDecision {
  action: 'ignore' | 'intercept';
  /** intercept only: the inward navigation target (null = home/exit path). */
  target: string | null;
  /** intercept only: show the exit hint toast (home). */
  exitHint: boolean;
  /** intercept only: the dirty form was NOT confirmed → block entirely. */
  blockedByForm: boolean;
  /** intercept only: the second back inside the window → exit the app. */
  exitNow: boolean;
}

/**
 * The pure decision for one back press (unit-tested): the coordinator
 * component applies it. `pathname` is the page the learner is ON (the
 * guard pops land on the same URL — the page never changed).
 */
export function decideBack(options: {
  pathname: string;
  dirtyForm: boolean;
  dirtyConfirmed: boolean;
  exitWindowActive: boolean;
}): BackDecision {
  const { pathname, dirtyForm, dirtyConfirmed, exitWindowActive } = options;

  if (dirtyForm && !dirtyConfirmed) {
    return { action: 'intercept', target: null, exitHint: false, blockedByForm: true, exitNow: false };
  }

  if (isHomePath(pathname)) {
    if (exitWindowActive) {
      return { action: 'intercept', target: null, exitHint: false, blockedByForm: false, exitNow: true };
    }
    return { action: 'intercept', target: null, exitHint: true, blockedByForm: false, exitNow: false };
  }

  const target = internalBackTarget(pathname);
  if (target && target !== pathname) {
    return { action: 'intercept', target, exitHint: false, blockedByForm: false, exitNow: false };
  }
  /* no target and not home — impossible via the table's fallback; the
   * honest answer is the exit hint (never a silent exit). */
  return { action: 'intercept', target: null, exitHint: true, blockedByForm: false, exitNow: false };
}
