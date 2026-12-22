'use client';

/**
 * HANASO — the command palette (Phase-3 CP-4).
 *
 * `Ctrl/Cmd + K` or a plain `?` opens it (never while typing in an input or
 * drawing on the Writing Canvas). It is the fast door to pages and the few
 * safe actions:
 *  - search works in Persian AND English (each item carries en keywords);
 *  - full keyboard navigation (cmdk) in RTL;
 *  - only AVAILABLE actions render — the offline sync command appears only
 *    when there really are queued reviews;
 *  - the review rating keys stay the runners' own contract (help lists them).
 */
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeftRight,
  BookOpenText,
  Bug,
  ChartColumnBig,
  Home,
  Map,
  MoonStar,
  Repeat2,
  Search,
  Settings,
} from 'lucide-react';

import { fa } from '@/messages/fa';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { notify, notifyUndo } from '@/lib/toast';
import { applyAppearance, readAppearance, writeAppearance } from '@/lib/appearance/client';
import { pendingReviewCount, syncPendingReviews } from '@/modules/offline/reviews';
import { SHORTCUT_HELP, isHelpTrigger, isPaletteOpenEvent, shouldIgnoreHotkey } from '@/modules/shortcuts/hotkeys';
import { REPORT_OPEN_EVENT } from '@/components/report-bug';

export const PALETTE_OPEN_EVENT = 'hanaso:palette-open';

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(0);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (shouldIgnoreHotkey(event)) return; // never while typing / drawing
      if (isPaletteOpenEvent(event)) {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }
      if (isHelpTrigger(event)) {
        event.preventDefault();
        setOpen(true);
      }
    };
    const onOpenEvent = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(PALETTE_OPEN_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(PALETTE_OPEN_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    void pendingReviewCount()
      .then((count) => setPending(count))
      .catch(() => setPending(0));
  }, [open]);

  const go = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  const toggleTheme = useCallback(() => {
    const previous = readAppearance();
    const nextTheme = (document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark') as 'light' | 'dark';
    const next = { ...previous, theme: nextTheme };
    writeAppearance(next);
    applyAppearance(next);
    setOpen(false);
    void fetch('/api/settings/prefs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ theme: nextTheme }),
    }).catch(() => {
      /* the local choice is already applied; the server copy retries later */
    });
    /* PHASE-3 CP-5 — a genuinely reversible action gets a REAL undo. */
    notifyUndo(fa.interact.themeChanged, fa.interact.undo, () => {
      writeAppearance(previous);
      applyAppearance(previous);
      void fetch('/api/settings/prefs', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ theme: previous.theme }),
      }).catch(() => undefined);
    });
  }, []);

  const syncNow = useCallback(async () => {
    setOpen(false);
    const result = await syncPendingReviews();
    if (result.offline) {
      notify('warning', fa.offlineReview.syncOffline);
      return;
    }
    if (result.failed > 0) {
      notify('warning', fa.offlineReview.syncPartial(result.sent, result.failed));
      return;
    }
    if (result.sent > 0) notify('success', fa.offlineReview.syncDone);
  }, []);

  return (
    <>
      {/* the desktop trigger — mobile keeps the bottom tab bar (no competing
          surface is allowed); the keyboard still works everywhere */}
      <button
        type="button"
        aria-label={fa.palette.triggerLabel}
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-30 hidden h-11 items-center gap-2 rounded-full border border-ink-faint bg-paper px-4 text-caption font-bold text-ink-soft shadow-card transition-colors hover:border-indigo hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:inline-flex"
        data-command-palette-trigger
      >
        <Search aria-hidden className="size-4" />
        {fa.palette.triggerLabel}
        <kbd className="rounded border border-ink-faint/60 bg-surface-warm px-1.5 py-0.5 font-mono" dir="ltr">
          Ctrl K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-24 translate-y-0 p-0" dir="rtl">
          <DialogHeader className="sr-only">
            <DialogTitle>{fa.palette.title}</DialogTitle>
            <DialogDescription>{fa.palette.lead}</DialogDescription>
          </DialogHeader>
          <Command data-command-palette>
            <CommandInput placeholder={fa.palette.placeholder} className="pe-12" />
            <CommandList>
              <CommandEmpty>{fa.palette.empty}</CommandEmpty>

              <CommandGroup heading={fa.palette.goTo}>
                <CommandItem onSelect={() => go('/')} keywords={['home', 'dashboard', 'house', 'safhe asli']}>
                  <Home aria-hidden className="size-4 text-ink-soft" />
                  {fa.nav.home}
                </CommandItem>
                <CommandItem onSelect={() => go('/learn')} keywords={['learn', 'path', 'journey', 'chapter', 'masir']}>
                  <Map aria-hidden className="size-4 text-ink-soft" />
                  {fa.nav.journey}
                </CommandItem>
                <CommandItem onSelect={() => go('/review')} keywords={['review', 'cards', 'fsrs', 'morur']}>
                  <Repeat2 aria-hidden className="size-4 text-ink-soft" />
                  {fa.nav.review}
                </CommandItem>
                <CommandItem onSelect={() => go('/review/all')} keywords={['review all', 'start review', 'morur hame']}>
                  <Repeat2 aria-hidden className="size-4 text-ink-soft" />
                  {fa.palette.reviewAll}
                </CommandItem>
                <CommandItem onSelect={() => go('/review/offline')} keywords={['offline', 'offline review', 'afline']}>
                  <ArrowLeftRight aria-hidden className="size-4 text-ink-soft" />
                  {fa.offlineReview.title}
                </CommandItem>
                <CommandItem onSelect={() => go('/library')} keywords={['library', 'cards', 'repo', 'makhzan']}>
                  <BookOpenText aria-hidden className="size-4 text-ink-soft" />
                  {fa.nav.library}
                </CommandItem>
                <CommandItem onSelect={() => go('/stats')} keywords={['stats', 'statistics', 'amar']}>
                  <ChartColumnBig aria-hidden className="size-4 text-ink-soft" />
                  {fa.palette.stats}
                </CommandItem>
                <CommandItem onSelect={() => go('/settings')} keywords={['settings', 'prefs', 'tanzimat']}>
                  <Settings aria-hidden className="size-4 text-ink-soft" />
                  {fa.nav.settings}
                </CommandItem>
              </CommandGroup>

              <CommandSeparator />
              <CommandGroup heading={fa.palette.actions}>
                <CommandItem onSelect={toggleTheme} keywords={['theme', 'dark', 'light', 'dark mode', 'halat']}>
                  <MoonStar aria-hidden className="size-4 text-ink-soft" />
                  {fa.palette.themeToggle}
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setOpen(false);
                    window.dispatchEvent(new CustomEvent(REPORT_OPEN_EVENT));
                  }}
                  keywords={['bug', 'report', 'problem', 'issue', 'gozaresh', 'moshkel']}
                >
                  <Bug aria-hidden className="size-4 text-ink-soft" />
                  {fa.interact.reportBugTitle}
                </CommandItem>
                {pending > 0 ? (
                  <CommandItem
                    onSelect={() => void syncNow()}
                    keywords={['sync', 'offline sync', 'hamahang', 'offline']}
                    data-palette-sync
                  >
                    <ArrowLeftRight aria-hidden className="size-4 text-ink-soft" />
                    {fa.palette.syncOffline}
                  </CommandItem>
                ) : null}
              </CommandGroup>

              <CommandSeparator />
              <CommandGroup heading={fa.palette.help}>
                {SHORTCUT_HELP.map((item) => (
                  <CommandItem key={item.keys} disabled className="justify-between" data-shortcut={item.keys}>
                    <span className="text-ink-soft">{item.label}</span>
                    <kbd
                      className="rounded border border-ink-faint/60 bg-surface-warm px-1.5 py-0.5 font-mono text-micro text-ink-soft"
                      dir="ltr"
                    >
                      {item.keys}
                    </kbd>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
