'use client';

/**
 * HANASO — the segmented offline-MODE control (OFFLINE-FIRST CP-6,
 * 2026-12-23 — the offline box redesign's shared piece).
 *
 * ONE compact segmented control for the three-mode choice, used by the
 * review box, the settings category, and the offline hub — visual-only
 * refactor of the FINAL-UX CP-6 radiogroup: standard spacing, one row,
 * a lighter visual weight, the clear selected state. EVERY semantic hook
 * is byte-identical: `role="radiogroup"` + `role="radio"` +
 * `aria-checked` + `data-offline-mode={choice}` + the same labels + the
 * same hints + the same changeMode contract. The three-mode BEHAVIOR is
 * untouched (CP-2's law).
 */
import { CloudDownload, CloudOff, RefreshCw } from 'lucide-react';

import { fa } from '@/messages/fa';
import { OFFLINE_MODE_CHOICES, type OfflineModeChoice } from '@/modules/offline/mode';

export function OfflineModeSegmented({
  mode,
  onChoose,
  showHint = true,
  ready = true,
}: {
  mode: OfflineModeChoice;
  onChoose: (next: OfflineModeChoice) => void;
  showHint?: boolean;
  ready?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        role="radiogroup"
        aria-label={fa.offlineReview.modeTitle}
        className="flex w-full max-w-sm overflow-hidden rounded-lg border border-ink-faint bg-paper"
      >
        {OFFLINE_MODE_CHOICES.map((choice, index) => {
          const selected = ready && mode === choice;
          return (
            <button
              key={choice}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChoose(choice)}
              data-offline-mode={choice}
              className={[
                'flex min-h-11 flex-1 items-center justify-center gap-1.5 px-2 text-small font-bold transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ai',
                index > 0 ? 'border-s border-ink-faint/60' : '',
                selected
                  ? 'bg-indigo text-paper'
                  : 'bg-paper text-ink-soft hover:bg-surface-warm hover:text-ink',
              ].join(' ')}
            >
              {choice === 'auto' ? (
                <CloudDownload aria-hidden className="size-4 shrink-0" />
              ) : choice === 'manual' ? (
                <RefreshCw aria-hidden className="size-4 shrink-0" />
              ) : (
                <CloudOff aria-hidden className="size-4 shrink-0" />
              )}
              <span className="truncate">
                {choice === 'auto'
                  ? fa.offlineReview.modeAuto
                  : choice === 'manual'
                    ? fa.offlineReview.modeManual
                    : fa.offlineReview.modeOff}
              </span>
            </button>
          );
        })}
      </div>
      {showHint ? (
        <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">
          {mode === 'auto'
            ? fa.offlineReview.modeAutoHint
            : mode === 'manual'
              ? fa.offlineReview.modeManualHint
              : fa.offlineReview.modeOffHint}
        </p>
      ) : null}
    </div>
  );
}
