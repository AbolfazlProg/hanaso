'use client';

/**
 * HANASO — the offline mode + the SEPARATE manual-sync opt-in (FINAL-UX CP-7;
 * OFFLINE-FIRST CP-2, 2026-12-23 — the LEARNING & REVIEW category; the
 * review hub carries the SAME mode control).
 *
 * ONE choice, three behaviors (auto | manual | off) — the same law the hub
 * renders: auto prepares itself while online; manual hands the downloads to
 * the learner; off never prepares anything new but NEVER deletes the
 * prepared cards, the pending events or the cached assets.
 *
 * OFFLINE-FIRST CP-2: the SEPARATE manual-sync setting (default OFF) — in
 * download mode «manual», review-event SYNC stays AUTOMATIC unless the
 * learner opts in here. The opt-in NEVER risks events: they stay queued and
 * the manual sync button (the hub + the offline surfaces) sends them.
 */
import { useEffect, useState } from 'react';

import { fa } from '@/messages/fa';
import {
  OFFLINE_MODE_CHOICES,
  readOfflineManualSync,
  readOfflineMode,
  writeOfflineManualSync,
  writeOfflineMode,
  type OfflineModeChoice,
} from '@/modules/offline/mode';

export function OfflineModeSettings() {
  const [mode, setMode] = useState<OfflineModeChoice>('auto');
  const [manualSync, setManualSync] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMode(readOfflineMode());
    setManualSync(readOfflineManualSync());
    setReady(true);
  }, []);

  const choose = (next: OfflineModeChoice) => {
    setMode(next);
    writeOfflineMode(next);
    void fetch('/api/settings/prefs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ offlineMode: next }),
    }).catch(() => {
      /* the local choice is already applied; the server copy retries later */
    });
  };

  const toggleManualSync = (next: boolean) => {
    setManualSync(next);
    writeOfflineManualSync(next);
    void fetch('/api/settings/prefs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ offlineManualSync: next }),
    }).catch(() => {
      /* the local choice is already applied; the server copy retries later */
    });
  };

  return (
    <div className="flex flex-col gap-3" data-settings-offline-mode>
      <div className="flex flex-col gap-2">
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

      {/* OFFLINE-FIRST CP-2 — the SEPARATE manual-sync opt-in. */}
      <div className="flex flex-col gap-1.5 border-t border-ink-faint/40 pt-3" data-settings-offline-manual-sync>
        <label className="flex items-center gap-2.5">
          <input
            type="checkbox"
            checked={ready && manualSync}
            onChange={(e) => toggleManualSync(e.target.checked)}
            className="size-4 accent-[var(--color-indigo)]"
          />
          <span className="text-small font-bold text-ink">{fa.offlineLessons.manualSyncTitle}</span>
        </label>
        <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{fa.offlineLessons.manualSyncHint}</p>
      </div>
    </div>
  );
}
