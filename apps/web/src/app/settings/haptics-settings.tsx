'use client';

/**
 * HANASO — the haptics setting (FINAL-UX CP-7 — the INTERACTIONS category).
 *
 * The subtle vibration feedback on meaningful review actions. Off = no
 * vibration anywhere; on a device without vibration support the toggle still
 * works (it simply has nothing to feel — the same law as the engine).
 */
import { useEffect, useState } from 'react';
import { fa } from '@/messages/fa';
import { hapticFeedback, hapticsEnabled, setHapticsEnabled } from '@/lib/haptics';

export function HapticsSettings() {
  const [on, setOn] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOn(hapticsEnabled());
    setReady(true);
  }, []);

  return (
    <div className="flex flex-col gap-2" data-settings-haptics>
      <span className="text-body font-bold text-ink">{fa.interact.hapticsTitle}</span>
      <div role="radiogroup" aria-label={fa.interact.hapticsTitle} className="flex flex-wrap gap-2">
        {[
          { value: true, label: fa.interact.hapticsOn },
          { value: false, label: fa.interact.hapticsOff },
        ].map((opt) => (
          <button
            key={String(opt.value)}
            type="button"
            role="radio"
            aria-checked={ready && on === opt.value}
            onClick={() => {
              setOn(opt.value);
              setHapticsEnabled(opt.value);
              if (opt.value) hapticFeedback('success'); // the user just felt it work
            }}
            className={[
              'flex min-h-11 items-center gap-2 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
              ready && on === opt.value
                ? 'border-indigo bg-indigo-wash text-indigo'
                : 'border-ink-faint bg-card text-ink-soft hover:border-ink-soft hover:text-ink',
            ].join(' ')}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{fa.interact.hapticsHint}</p>
    </div>
  );
}
