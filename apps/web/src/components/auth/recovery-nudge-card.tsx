/**
 * HANASO — the dismissible recovery-nudge card (client twin).
 *
 * The server resolved the danger; this shell only owns the per-browser
 * TEMPORARY dismissal (localStorage) so the warning is a nudge, not a wall.
 *
 * OWNER UI/UX PASS (2026-12-20): the card got COMPACT — one short title row,
 * one short body line, the same clear CTA — so it can never outrank the
 * primary learning card it sits above. The dismissal is the owner's
 * «بعداً یادآوری کن»: a TEMPORARY deferral (7 days), never a permanent
 * silence — the security nudge returns weekly until a recovery method is
 * actually active. Dismissing NEVER marks recovery active (the server-side
 * hasRecoveryMethod check alone decides; a deferral is client-only), and
 * the real security state re-resolves on every refresh/re-login.
 */
'use client';

import { useEffect, useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { fa } from '@/messages/fa';

/** v2: stores the ISO dismissal TIME (a deferral with expiry), not a flag. */
const DISMISS_KEY = 'hanaso_recovery_nudge_dismissed_v2';
/** The «بعداً یادآوری کن» window — the nudge returns until recovery is real. */
const DISMISS_TTL_MS = 7 * 24 * 3600 * 1000;

/** True when the stored deferral is still inside its window (v1 = forever → expired). */
function isDeferredNow(): boolean {
  try {
    const raw = window.localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const dismissedAt = Number(raw);
    if (!Number.isFinite(dismissedAt) || dismissedAt <= 0) return false;
    return Date.now() - dismissedAt < DISMISS_TTL_MS;
  } catch {
    return false; // storage denied — always show the warning
  }
}

export function RecoveryNudgeCard() {
  /* tri-state: null = still resolving (render nothing → no flash), then the
   * honest per-browser deferral state. */
  const [deferred, setDeferred] = useState<boolean | null>(null);

  useEffect(() => {
    setDeferred(isDeferredNow());
    /* the deferral expires while the tab stays open (e.g. the week rolls
     * over) — re-check on focus so the reminder honestly returns. */
    const onVisible = () => {
      if (document.visibilityState === 'visible') setDeferred(isDeferredNow());
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  if (deferred !== false) return null;

  return (
    /* COMPACT (owner 2026-12-20): one title row + one body line + the CTA
     * row — the shu accent stays (security importance), tempered to a thin
     * border + wash so it never floods the dashboard. Same stack shape as
     * the settings-security warning block. */
    <aside role="alert" className="flex flex-col gap-1.5 rounded-md border-2 border-shu/50 bg-shu/5 px-3.5 py-2.5">
      <h2 className="flex items-center gap-2 text-small font-black leading-[var(--leading-fa)] text-shu-deep">
        <TriangleAlert aria-hidden className="size-4 shrink-0" />
        {fa.auth.recoveryNudgeTitle}
      </h2>
      <p className="text-small leading-[var(--leading-fa)] text-ink">{fa.auth.recoveryNudgeBody}</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <a
          href="/settings/security"
          hrefLang="fa"
          className="rounded-md bg-shu px-3.5 py-1.5 text-small font-extrabold text-card transition-colors hover:bg-shu-deep focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-shu"
        >
          {fa.auth.recoveryNudgeCta}
        </a>
        <button
          type="button"
          onClick={() => {
            try {
              window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
            } catch {
              /* storage denied — hide for this render only */
            }
            setDeferred(true);
          }}
          className="cursor-pointer rounded-sm text-caption font-bold text-ink-soft underline decoration-2 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-shu"
        >
          {fa.auth.recoveryNudgeDismiss}
        </button>
      </div>
    </aside>
  );
}
