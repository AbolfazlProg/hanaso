'use client';

/**
 * HANASO — the offline review mode (FINAL-UX CP-7 — the LEARNING & REVIEW
 * category; the review hub carries the SAME control).
 *
 * ONE choice, three behaviors (auto | manual | off) — the same law the hub
 * renders: auto prepares itself while online; manual hands the downloads to
 * the learner; off never prepares anything new but NEVER deletes the
 * prepared cards, the pending events or the cached assets.
 */
import { useEffect, useState } from 'react';

import { fa } from '@/messages/fa';
import {
  OFFLINE_MODE_CHOICES,
  OFFLINE_MODE_EVENT,
  normalizeOfflineMode,
  readOfflineMode,
  applyOfflineMode,
  type OfflineModeChoice,
} from '@/modules/offline/mode';

export function OfflineModeSettings() {
  const [mode, setMode] = useState<OfflineModeChoice>('auto');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMode(readOfflineMode());
    setReady(true);
    /* CP-2 — keep the radios in step with the ONE door (a change on the
     * review box, or the fresh-device server adopt, updates this box too). */
    const onModeEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ mode?: OfflineModeChoice }>).detail;
      if (detail?.mode) setMode(normalizeOfflineMode(detail.mode));
    };
    window.addEventListener(OFFLINE_MODE_EVENT, onModeEvent);
    return () => window.removeEventListener(OFFLINE_MODE_EVENT, onModeEvent);
  }, []);

  const choose = (next: OfflineModeChoice) => {
    setMode(next);
    void applyOfflineMode(next); /* the ONE door: local truth now, server copy best-effort (an offline change flushes on reconnect) */
  };

  return (
    <div className="flex flex-col gap-2" data-settings-offline-mode>
      <span className="text-body font-bold text-ink">{fa.offlineReview.modeTitle}</span>
      <div role="radiogroup" aria-label={fa.offlineReview.modeTitle} className="flex flex-wrap gap-2">
        {OFFLINE_MODE_CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            role="radio"
            aria-checked={ready && mode === choice}
            onClick={() => choose(choice)}
            data-offline-mode={choice}
            className={[
              'flex min-h-11 items-center rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
              ready && mode === choice
                ? 'border-indigo bg-indigo-wash text-indigo'
                : 'border-ink-faint bg-card text-ink-soft hover:border-ink-soft hover:text-ink',
            ].join(' ')}
          >
            {choice === 'auto'
              ? fa.offlineReview.modeAuto
              : choice === 'manual'
                ? fa.offlineReview.modeManual
                : fa.offlineReview.modeOff}
          </button>
        ))}
      </div>
      <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">
        {mode === 'auto'
          ? fa.offlineReview.modeAutoHint
          : mode === 'manual'
            ? fa.offlineReview.modeManualHint
            : fa.offlineReview.modeOffHint}
      </p>
    </div>
  );
}
