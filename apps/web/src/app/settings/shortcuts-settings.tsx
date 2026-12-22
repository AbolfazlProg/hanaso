'use client';

/**
 * HANASO — the shortcuts help (FINAL-UX CP-7 — the INTERACTIONS category).
 *
 * The REAL shortcuts (the physical-key law of CP-2) in one honest card —
 * each row is the same command the palette runs, plus the door that opens
 * the palette itself. No new keys; nothing invented.
 */
import { Keyboard } from 'lucide-react';

import { fa } from '@/messages/fa';
import { SHORTCUT_HELP } from '@/modules/shortcuts/hotkeys';
import { PALETTE_OPEN_EVENT } from '@/components/shortcuts/command-palette';

export function ShortcutsSettings() {
  return (
    <div className="flex flex-col gap-3" data-settings-shortcuts>
      <span className="text-body font-bold text-ink">{fa.interact.shortcutsTitle}</span>
      <ul className="flex flex-col gap-1.5">
        {SHORTCUT_HELP.map((item) => (
          <li
            key={item.keys}
            className="flex items-center justify-between gap-3 rounded-md border border-ink-faint/50 bg-paper px-3 py-2"
          >
            <span className="flex min-w-0 flex-col">
              <span className="text-small font-bold text-ink">{item.label}</span>
              <span className="text-caption text-ink-soft">{item.scope}</span>
            </span>
            <kbd
              className="shrink-0 rounded border border-ink-faint/60 bg-surface-warm px-1.5 py-0.5 font-mono text-micro text-ink-soft"
              dir="ltr"
            >
              {item.keys}
            </kbd>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent(PALETTE_OPEN_EVENT))}
        className="flex h-11 w-fit items-center gap-2 rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
      >
        <Keyboard aria-hidden className="size-4" />
        {fa.palette.triggerLabel}
        <kbd
          className="rounded border border-ink-faint/60 bg-surface-warm px-1.5 py-0.5 font-mono text-micro"
          dir="ltr"
        >
          Ctrl K
        </kbd>
      </button>
    </div>
  );
}
