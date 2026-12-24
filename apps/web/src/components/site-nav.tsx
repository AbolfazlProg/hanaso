/**
 * HANASO — SiteNav (TASK-HANASO-17 §۴) — server component (links + badge).
 *
 * UX-AUDIT #135/#144 — the product shell is complete now that every
 * destination EXISTS:
 *   خانه (/) · مسیر یادگیری (/learn) · مرور (/review — the REAL FSRS runner)
 * plus the settings gear (/settings) on the top bar. The old rule stands: a
 * link to a non-existent page is a DEAD CONTROL — so the nav only grew when
 * the surfaces became real (the review runner went live in Part-2 ج; the
 * settings/profile page ships with this audit repair).
 *
 * The review badge is the learner's TRUE due count (server-computed, best
 * effort — a store failure renders the badge-less link, never a fake number).
 *
 * Placement (nav-blueprint v3 §۲ — immersion):
 *   desktop ≥md: slim top bar;   mobile: fixed bottom tab bar with
 *   safe-area padding (three tabs — the audited empty third slot is the
 *   review tab now). Rendered ONLY on top-level pages (home / /learn /
 *   chapter map / review / settings) — immersive sessions never show it.
 *
 * AIZEN (DD-084): paper surface, indigo structural border, lucide icons
 * (no emoji), state = weight + underline (never color alone).
 */
import Link from 'next/link';
import { Home, LogIn, Map, Repeat2, Settings, UserRound } from 'lucide-react';
import { fa } from '@/messages/fa';
import { resolveAccount } from '@/lib/auth/server';
import { ConnectionStatusDot } from '@/components/connection/status-dot';
import { HanasoMark } from '@/components/brand/hanaso-mark';

export type NavDestination = 'home' | 'learn' | 'review' | 'account' | 'settings';

export interface SiteNavProps {
  /** V8: null = a surface that is NO nav destination (settings, profile…)
   *  — no underline is honest there (owner: «تو تنظیمات نمیره اون خطش»). */
  active: NavDestination | null;
  /**
   * The learner's REAL due count (server-resolved). Undefined → the badge-less
   * link (404 pages / surfaces without an identity). The NAV never resolves
   * data itself — it is presentational, so jsdom unit tests render it as-is.
   */
  reviewDueCount?: number | null;
}

const DESTINATIONS: { key: NavDestination; href: string; label: string; Icon: typeof Home }[] = [
  { key: 'home', href: '/', label: fa.nav.home, Icon: Home },
  { key: 'learn', href: '/learn', label: fa.nav.journey, Icon: Map },
  /* ROOT-FIX §۳ (owner mission 2026-12-08: «با انتخاب مرور مستقیماً وارد
   * کارت‌ها می‌شویم»): the nav lands on the REVIEW HUB (/review) — the
   * decision page with the Review-All primary path, the five honest
   * categories and the library door. The runners stay one click away; the
   * hub is now unreachable-by-nav bug is closed. */
  { key: 'review', href: '/review', label: fa.nav.review, Icon: Repeat2 },
];

/**
 * Best-effort due count for the review badge — ROOT-FIX §۵: the ONE number.
 * The badge used to read the KANA store only (vocab cards were invisible →
 * the owner concluded words never entered review). It now reads the unified
 * stats service (kana + vocab + legacy due turns), the same source Home, the
 * hub and the session pages use. Never throws, never fakes.
 */
export async function resolveReviewDueCount(): Promise<number | null> {
  const { resolveReviewBadgeCount } = await import('@/modules/review/stats');
  return resolveReviewBadgeCount();
}

export async function SiteNav({
  active,
  reviewDueCount,
  accountHref,
  accountLabel,
}: SiteNavProps & { accountHref?: string; accountLabel?: string }) {
  /* FINAL-QUALITY CP-1 (the logout-illusion root fix): a page that forgets
   * to resolve the account door must NEVER render the guest login icon for
   * a signed-in learner — the journey map did exactly that after a station
   * completed, and the owner read it as «از حساب خارج شدم». The nav is the
   * ONE place that resolves the door itself when the page didn't pass it. */
  const door = accountHref
    ? { href: accountHref, label: accountLabel ?? fa.auth.navLogin }
    : await resolveAccountDoor();
  const dueCount = reviewDueCount ?? null;

  const reviewLabel = (label: string) =>
    dueCount !== null && dueCount > 0 ? (
      <span className="inline-flex items-center gap-1.5">
        {label}
        <span
          className="grid min-w-6 place-items-center rounded-full bg-shu px-1.5 py-0.5 text-micro font-black text-paper"
          data-review-badge
        >
          {new Intl.NumberFormat('fa-IR').format(dueCount)}
        </span>
      </span>
    ) : (
      label
    );

  return (
    <>
      {/* ---- desktop / tablet: slim top bar ---- */}
      <header className="sticky top-0 z-30 border-b-2 border-indigo bg-paper/95 backdrop-blur">
        <nav aria-label={fa.nav.ariaLabel} className="mx-auto flex h-14 w-full max-w-3xl items-center gap-1 px-4">
          <span className="me-auto flex items-center gap-2 text-body font-black text-indigo">
            {/* POST-RELEASE CP10 — the real brand mark leads the wordmark
             * (the vermilion seal: 話 + the speech tail). The connection
             * pip stays beside the brand (OFFLINE-FIRST CP-4: green =
             * reachable, grey = offline, red = unreachable, amber =
             * reconnecting / pending sync; the tooltip + the accessible
             * label always name the exact condition). */}
            <HanasoMark className="size-8 shrink-0" />
            هاناسو
            <ConnectionStatusDot />
          </span>
          {/* the destination links live on the TOP bar only ≥md — on phones the
           * bottom tab bar is the navigation (never two competing menus). */}
          {DESTINATIONS.map(({ key, href, label }) => (
            <Link
              key={key}
              href={href}
              hrefLang="fa"
              /* FIX-D (owner 2026-12-07: «سایت کند شده»): the nav links no
               * longer prefetch — 8 parallel RSC prefetches (~2.5s of the
               * 1-core VPS) competed with the real page load, and these
               * auth-gated pages are force-dynamic anyway: the prefetched
               * payload was stale by the time it was needed. */
              prefetch={false}
              aria-current={active === key ? 'page' : undefined}
              aria-label={
                key === 'review' && dueCount !== null && dueCount > 0 ? fa.nav.reviewAriaDue(dueCount) : undefined
              }
              className={[
                'hidden h-11 items-center rounded-md px-4 text-body font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:flex',
                active === key
                  ? 'bg-indigo-wash text-indigo underline decoration-2 underline-offset-8'
                  : 'text-ink-soft hover:bg-surface-warm hover:text-ink',
              ].join(' ')}
            >
              {key === 'review' ? reviewLabel(label) : label}
            </Link>
          ))}
          {/* M1 · AUTH-ACCOUNTS: the account door — logged-in users manage
              their security methods, anonymous visitors reach the login hub. */}
          <AuthNavLink accountHref={door.href} accountLabel={door.label} active={active === 'account'} />
          <Link
            href="/settings"
            hrefLang="fa"
            prefetch={false} /* FIX-D — see the DESTINATIONS note above */
            aria-label={fa.nav.settings}
            aria-current={active === 'settings' ? 'page' : undefined}
            className={[
              /* FINAL-QUALITY CP-1: the settings gear is reachable from the
               * header on EVERY size — mobile previously had no settings
               * door at all (the owner's «دسترسی مستقیم به تنظیمات»). */
              'flex h-11 w-11 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
              // V8 (report #3): the settings gear underlines ONLY on the
              // settings surface (active === null) — «تو تنظیمات … اون خطش
              // نشون نمیده» was a missing-state bug, fixed with a visible one.
              active === 'settings'
                ? 'bg-indigo-wash text-indigo underline decoration-2 underline-offset-8'
                : 'text-ink-soft hover:bg-surface-warm hover:text-ink',
            ].join(' ')}
          >
            <Settings aria-hidden className="size-5" />
          </Link>
        </nav>
      </header>

      {/* ---- mobile: fixed bottom tab bar (immersive pages never render it).
       * OWNER UI/UX PASS (2026-12-20): the bar's geometry (row height, top
       * border, safe-area padding) is owned by [data-site-nav-bottom] in
       * globals.css — the SAME --bottom-nav-* tokens every bottom-nav page
       * reserves with pb-nav-safe, so the bar and the reserve can never
       * drift apart (the old min-h-14/border-t-2 + per-page pb-24/pb-28
       * guesses left cards behind the bar on safe-area devices). ---- */}
      <nav
        aria-label={fa.nav.ariaLabel}
        data-site-nav-bottom
        className="fixed inset-x-0 bottom-0 z-30 bg-paper/97 backdrop-blur md:hidden"
      >
        {/* OFFLINE-FIRST CP-4: the mobile bar's connection pip — the same
         * honest dot as the header, pinned to the bar's top edge (never
         * disturbing the three-tab grid). */}
        <span className="absolute end-3 -top-1.5 z-10 flex h-3 items-center">
          <ConnectionStatusDot />
        </span>
        <ul className="mx-auto grid max-w-md grid-cols-3">
          {DESTINATIONS.map(({ key, href, label, Icon }) => (
            <li key={key}>
              <Link
                href={href}
                hrefLang="fa"
                prefetch={false} /* FIX-D — same as the top bar */
                aria-current={active === key ? 'page' : undefined}
                aria-label={
                  key === 'review' && dueCount !== null && dueCount > 0 ? fa.nav.reviewAriaDue(dueCount) : undefined
                }
                className={[
                  'flex flex-col items-center justify-center gap-0.5 text-caption font-bold transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ai',
                  active === key ? 'text-indigo' : 'text-ink-soft',
                ].join(' ')}
              >
                <span className="relative">
                  <Icon aria-hidden className="size-5" />
                  {key === 'review' && dueCount !== null && dueCount > 0 ? (
                    <span
                      className="absolute -end-2.5 -top-1.5 grid min-w-4 place-items-center rounded-full bg-shu px-1 text-micro font-black text-paper"
                      data-review-badge
                    >
                      {new Intl.NumberFormat('fa-IR').format(dueCount)}
                    </span>
                  ) : null}
                </span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

/** M1 · AUTH-ACCOUNTS — the account door on the top bar (all sizes). */
function AuthNavLink({
  accountHref,
  accountLabel,
  active = false,
}: {
  /** The resolved door (always present after CP-1 — SiteNav resolves it). */
  accountHref?: string;
  accountLabel?: string;
  /** V8: the security/profile pages underline the door (their surface's
   *  honest active state); login/other pages never do. */
  active?: boolean;
}) {
  const href = accountHref ?? '/auth/login';
  const label = accountLabel ?? fa.auth.navLogin;
  /* The icon tells the truth: the LOGIN door only when the resolved target
   * actually IS the login page; every authenticated account door gets the
   * person icon (never a login icon on a signed-in surface). */
  const AuthIcon = href === '/auth/login' ? LogIn : UserRound;
  return (
    <Link
      href={href}
      hrefLang="fa"
      prefetch={false} /* FIX-D — same as the nav destinations */
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      className={[
        'inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
        active
          ? 'bg-indigo-wash text-indigo underline decoration-2 underline-offset-8'
          : 'text-ink-soft hover:bg-surface-warm hover:text-ink',
      ].join(' ')}
    >
      <AuthIcon aria-hidden className="size-5" />
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}

/** M1: where should the account door point? (server-resolved per render) */
export async function resolveAccountDoor(): Promise<{ href: string; label: string }> {
  try {
    const account = await resolveAccount();
    if (account) return { href: '/settings/security', label: fa.auth.navAccount };
  } catch {
    /* store unavailable — anonymous door */
  }
  return { href: '/auth/login', label: fa.auth.navLogin };
}
