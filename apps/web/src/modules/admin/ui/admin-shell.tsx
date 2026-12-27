/**
 * HANASO — OWNER ADMIN PANEL shell (client, 2026-12-27).
 *
 * The professional, quiet control-center chrome — deliberately NOT an
 * off-the-shelf admin template look:
 *  - Aizen tokens only (paper/card/ink/indigo, chart ramp);
 *  - grouped sidebar (overview · people · learning · reliability),
 *    collapsing to a top bar + sheet on mobile (true responsive);
 *  - dark/light follows the app-wide data-theme (no separate theme);
 *  - the lock action (قفل پنل) calls DELETE /api/admin/gate then routes
 *    back to the gate — the panel never stays open behind you.
 */
'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Activity,
  BellRing,
  ChevronLeft,
  CloudOff,
  Database,
  Gauge,
  LifeBuoy,
  Lock,
  Menu,
  ScrollText,
  Sparkles,
  TrendingUp,
  UsersRound,
} from 'lucide-react';

import { fa } from '@/messages/fa';

interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
}

const GROUPS: Array<{ title: string | null; items: NavItem[] }> = [
  {
    title: null,
    items: [{ href: '/admin', label: fa.admin.navDashboard, icon: <Gauge aria-hidden className="size-4" /> }],
  },
  {
    title: 'کاربران و آموزش',
    items: [
      { href: '/admin/users', label: fa.admin.navUsers, icon: <UsersRound aria-hidden className="size-4" /> },
      { href: '/admin/learning', label: fa.admin.navLearning, icon: <LifeBuoy aria-hidden className="size-4 rotate-45" /> },
      { href: '/admin/quality', label: fa.admin.navQuality, icon: <TrendingUp aria-hidden className="size-4" /> },
      { href: '/admin/fsrs', label: fa.admin.navFsrs, icon: <Activity aria-hidden className="size-4" /> },
    ],
  },
  {
    title: 'اعلان و پشتیبانی',
    items: [
      { href: '/admin/notify', label: fa.admin.navNotify, icon: <BellRing aria-hidden className="size-4" /> },
      { href: '/admin/announcements', label: fa.admin.navAnnouncements, icon: <Sparkles aria-hidden className="size-4" /> },
      { href: '/admin/support', label: fa.admin.navSupport, icon: <LifeBuoy aria-hidden className="size-4" /> },
    ],
  },
  {
    title: 'زیرساخت',
    items: [
      { href: '/admin/offline', label: fa.admin.navOffline, icon: <CloudOff aria-hidden className="size-4" /> },
      { href: '/admin/system', label: fa.admin.navSystem, icon: <Database aria-hidden className="size-4" /> },
      { href: '/admin/audit', label: fa.admin.navAudit, icon: <ScrollText aria-hidden className="size-4" /> },
    ],
  },
];

function isActive(pathname: string, href: string): boolean {
  if (href === '/admin') return pathname === '/admin';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function lockPanel() {
    try {
      await fetch('/api/admin/gate', { method: 'DELETE' });
    } finally {
      router.push('/admin/gate');
    }
  }

  const nav = (
    <nav aria-label="ناوبری پنل" className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
      {GROUPS.map((group, gi) => (
        <div key={gi} className="flex flex-col gap-1">
          {group.title && (
            <p className="px-2 pb-1 text-caption font-bold text-ink-soft">{group.title}</p>
          )}
          {group.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              className={[
                'flex items-center gap-2.5 rounded-md px-2.5 py-2 text-small transition-colors',
                isActive(pathname, item.href)
                  ? 'bg-indigo font-bold text-paper'
                  : 'text-ink hover:bg-indigo-wash',
              ].join(' ')}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
              {isActive(pathname, item.href) && <ChevronLeft aria-hidden className="ms-auto size-3.5" />}
            </Link>
          ))}
        </div>
      ))}
      <button
        type="button"
        onClick={lockPanel}
        className="mt-auto flex items-center gap-2.5 rounded-md px-2.5 py-2 text-small text-error hover:bg-surface-sunken"
      >
        <Lock aria-hidden className="size-4" />
        <span>{fa.admin.lock}</span>
      </button>
    </nav>
  );

  return (
    <div dir="rtl" className="flex min-h-dvh bg-paper text-ink">
      {/* desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-s-2 border-ink-faint bg-card lg:flex">
        <div className="border-b-2 border-ink-faint px-4 py-4">
          <p className="text-body font-black text-indigo">{fa.admin.brandTitle}</p>
          <p className="text-caption text-ink-soft">{fa.admin.brandSub}</p>
        </div>
        {nav}
      </aside>

      {/* mobile top bar + drawer */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b-2 border-ink-faint bg-card px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="منوی پنل"
            className="rounded-md p-1.5 hover:bg-surface-sunken"
          >
            <Menu aria-hidden className="size-5" />
          </button>
          <p className="text-body font-bold text-indigo">{fa.admin.brandTitle}</p>
          <button
            type="button"
            onClick={lockPanel}
            className="ms-auto rounded-md p-1.5 text-error hover:bg-surface-sunken"
            aria-label={fa.admin.lock}
          >
            <Lock aria-hidden className="size-4" />
          </button>
        </header>
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
            <button
              type="button"
              aria-label="بستن منو"
              className="absolute inset-0 bg-scrim"
              onClick={() => setOpen(false)}
            />
            <aside className="absolute inset-y-0 start-0 flex w-72 max-w-[85vw] flex-col bg-card shadow-lg">
              <div className="border-b-2 border-ink-faint px-4 py-4">
                <p className="text-body font-black text-indigo">{fa.admin.brandTitle}</p>
                <p className="text-caption text-ink-soft">{fa.admin.brandSub}</p>
              </div>
              {nav}
            </aside>
          </div>
        )}

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
