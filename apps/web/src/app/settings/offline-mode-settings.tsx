'use client';

/**
 * HANASO — the offline review mode (FINAL-UX CP-7 — the LEARNING & REVIEW
 * category; the review hub carries the SAME control).
 *
 * ONE choice, three behaviors (auto | manual | off) — the same law the hub
 * renders: auto prepares itself while online; manual hands the downloads to
 * the learner; off never prepares anything new but NEVER deletes the
 * prepared cards, the pending events or the cached assets.
 *
 * CP-2: the ONE mode door (`applyOfflineMode`) + the live sync with every
 * other surface through the `hanaso:offline-mode` event. CP-6: the shared
 * segmented control (visual only — the radiogroup semantics and every
 * data-offline-mode hook are byte-identical).
 */
import { useEffect, useState } from 'react';

import { fa } from '@/messages/fa';
import {
  OFFLINE_MODE_EVENT,
  normalizeOfflineMode,
  readOfflineMode,
  applyOfflineMode,
  type OfflineModeChoice,
} from '@/modules/offline/mode';
import { OfflineModeSegmented } from '@/components/offline/mode-segmented';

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
    return () => {
      window.removeEventListener(OFFLINE_MODE_EVENT, onModeEvent);
    };
  }, []);

  const choose = (next: OfflineModeChoice) => {
    setMode(next);
    void applyOfflineMode(
      next,
    ); /* the ONE door: local truth now, server copy best-effort (an offline change flushes on reconnect) */
  };

  return (
    <div className="flex flex-col gap-1.5" data-settings-offline-mode>
      <span className="text-body font-bold text-ink">{fa.offlineReview.modeTitle}</span>
      {/* CP-6: the shared segmented control — the semantics are byte-identical. */}
      <OfflineModeSegmented mode={mode} onChoose={choose} ready={ready} />
    </div>
  );
}
