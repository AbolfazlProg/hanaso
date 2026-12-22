'use client';

/**
 * HANASO — the command palette (Phase-3 CP-4; FINAL-UX CP-3 — ONE list).
 *
 * `Ctrl/Cmd + K` or a plain `?` (the physical Slash — Persian layouts too)
 * opens it. FINAL-UX CP-3 unified the two lists into ONE ACTIONABLE list:
 * every row = icon + label + a short description + ITS OWN kbd hint (when a
 * real shortcut exists), and clicking the row RUNS the command. The old
 * duplicate, non-runnable «help» group is gone — the palette IS the help.
 *
 * Laws kept from CP-4:
 *  - Persian AND English search (each item carries en keywords);
 *  - full keyboard navigation (arrows + Enter) in RTL, Escape closes (cmdk);
 *  - only AVAILABLE actions render — the sync command appears only when
 *    reviews are really queued;
 *  - no NEW shortcuts invented: only the project's real goto/palette keys
 *    are displayed.
 */
import { type ReactNode, useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftRight, BarChart3, BookOpenText, Bug, Home, Map, MoonStar, Repeat2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { notify, notifyUndo } from '@/lib/toast';
import { applyAppearance, readAppearance, writeAppearance } from '@/lib/appearance/client';
import { pendingReviewCount, syncPendingReviews } from '@/modules/offline/reviews';
import { isHelpTrigger, isPaletteOpenEvent, shouldIgnoreHotkey } from '@/modules/shortcuts/hotkeys';
import { REPORT_OPEN_EVENT } from '@/components/report-bug';

export const PALETTE_OPEN_EVENT = 'hanaso:palette-open';

/** ONE command row: icon + label + description + its own kbd hint. */
interface PaletteCommand {
  id: string;
  group: 'pages' | 'actions';
  icon: ReactNode;
  label: string;
  description: string;
  keywords: string[];
  /** The project's REAL shortcut for this exact command (never invented). */
  kbd?: string;
  run: () => void;
}

/** The latin kbd chip — always LTR, even inside the RTL list. */
function KbdHint({ keys }: { keys: string }) {
  if (!keys) return null;
  return (
    <kbd
      className="ms-auto hidden shrink-0 rounded border border-ink-faint/60 bg-surface-warm px-1.5 py-0.5 font-mono text-micro text-ink-soft sm:inline-block"
      dir="ltr"
      data-palette-kbd={keys}
    >
      {keys}
    </kbd>
  );
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(0);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (shouldIgnoreHotkey(event)) return; // never while typing / drawing / IME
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
    /* a genuinely reversible action gets a REAL undo. */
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

  /* THE ONE LIST — every row is runnable and carries its own shortcut hint.
   * The kbd strings mirror the project's REAL keys (modules/shortcuts). */
  const commands: PaletteCommand[] = [
    {
      id: 'home',
      group: 'pages',
      icon: <Home aria-hidden className="size-4 text-ink-soft" />,
      label: fa.nav.home,
      description: fa.palette.homeHint,
      keywords: ['home', 'dashboard', 'house', 'safhe asli'],
      kbd: 'G H',
      run: () => go('/'),
    },
    {
      id: 'journey',
      group: 'pages',
      icon: <Map aria-hidden className="size-4 text-ink-soft" />,
      label: fa.nav.journey,
      description: fa.palette.journeyHint,
      keywords: ['learn', 'path', 'journey', 'chapter', 'masir'],
      kbd: 'G L',
      run: () => go('/learn'),
    },
    {
      id: 'review',
      group: 'pages',
      icon: <Repeat2 aria-hidden className="size-4 text-ink-soft" />,
      label: fa.nav.review,
      description: fa.palette.reviewHint,
      keywords: ['review', 'cards', 'fsrs', 'morur'],
      kbd: 'G R',
      run: () => go('/review'),
    },
    {
      id: 'review-all',
      group: 'pages',
      icon: <BarChart3 aria-hidden className="size-4 text-ink-soft" />,
      label: fa.palette.reviewAll,
      description: fa.palette.reviewAllHint,
      keywords: ['review all', 'start review', 'morur hame'],
      run: () => go('/review/all'),
    },
    {
      id: 'offline-review',
      group: 'pages',
      icon: <ArrowLeftRight aria-hidden className="size-4 text-ink-soft" />,
      label: fa.offlineReview.title,
      description: fa.palette.offlineHint,
      keywords: ['offline', 'offline review', 'afline'],
      run: () => go('/review/offline'),
    },
    {
      id: 'library',
      group: 'pages',
      icon: <BookOpenText aria-hidden className="size-4 text-ink-soft" />,
      label: fa.nav.library,
      description: fa.palette.libraryHint,
      keywords: ['library', 'cards', 'repo', 'makhzan'],
      run: () => go('/library'),
    },
    {
      id: 'stats',
      group: 'pages',
      icon: <BarChart3 aria-hidden className="size-4 text-ink-soft" />,
      label: fa.palette.stats,
      description: fa.palette.statsHint,
      keywords: ['stats', 'statistics', 'amar'],
      run: () => go('/stats'),
    },
    {
      id: 'settings',
      group: 'pages',
      icon: <Map aria-hidden className="size-4 text-ink-soft" />,
      label: fa.nav.settings,
      description: fa.palette.settingsHint,
      keywords: ['settings', 'prefs', 'tanzimat'],
      kbd: 'G S',
      run: () => go('/settings'),
    },
    {
      id: 'theme',
      group: 'actions',
      icon: <MoonStar aria-hidden className="size-4 text-ink-soft" />,
      label: fa.palette.themeToggle,
      description: fa.palette.themeToggleHint,
      keywords: ['theme', 'dark', 'light', 'dark mode', 'halat'],
      run: toggleTheme,
    },
    {
      id: 'report',
      group: 'actions',
      icon: <Bug aria-hidden className="size-4 text-ink-soft" />,
      label: fa.interact.reportBugTitle,
      description: fa.palette.reportHint,
      keywords: ['bug', 'report', 'problem', 'issue', 'gozaresh', 'moshkel'],
      run: () => {
        setOpen(false);
        window.dispatchEvent(new CustomEvent(REPORT_OPEN_EVENT));
      },
    },
    ...(pending > 0
      ? ([
          {
            id: 'sync',
            group: 'actions',
            icon: <ArrowLeftRight aria-hidden className="size-4 text-ink-soft" />,
            label: fa.palette.syncOffline,
            description: fa.offlineReview.pendingCount(pending),
            keywords: ['sync', 'offline sync', 'hamahang', 'offline'],
            run: () => void syncNow(),
          } satisfies PaletteCommand,
        ] satisfies PaletteCommand[])
      : []),
  ];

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
        <span aria-hidden className="size-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </span>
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

              {/* THE ONE LIST — pages first, then the actions. Every row is
                  runnable; each carries its own kbd hint when one exists. */}
              <CommandGroup heading={fa.palette.goTo}>
                {commands
                  .filter((command) => command.group === 'pages')
                  .map((command) => (
                    <CommandItem
                      key={command.id}
                      onSelect={command.run}
                      keywords={command.keywords}
                      data-palette-command={command.id}
                      className="items-center gap-2"
                    >
                      {command.icon}
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate text-body font-bold">{command.label}</span>
                        <span className="truncate text-caption text-ink-soft">{command.description}</span>
                      </span>
                      <KbdHint keys={command.kbd ?? ''} />
                    </CommandItem>
                  ))}
              </CommandGroup>

              <CommandGroup heading={fa.palette.actions}>
                {commands
                  .filter((command) => command.group === 'actions')
                  .map((command) => (
                    <CommandItem
                      key={command.id}
                      onSelect={command.run}
                      keywords={command.keywords}
                      data-palette-command={command.id}
                      data-palette-sync={command.id === 'sync' ? true : undefined}
                      className="items-center gap-2"
                    >
                      {command.icon}
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate text-body font-bold">{command.label}</span>
                        <span className="truncate text-caption text-ink-soft">{command.description}</span>
                      </span>
                      <KbdHint keys={command.kbd ?? ''} />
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
