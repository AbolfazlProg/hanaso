'use client';

/**
 * HANASO — appearance & accessibility settings (Phase-3 CP-3).
 *
 * Three controls, each applied instantly (localStorage + the html data
 * attributes) AND persisted server-side through /api/settings/prefs so the
 * choice survives a re-login on another device. The local write is the
 * instant one; the POST is the durable one (a failure is shown, never hidden).
 */
import { useEffect, useRef, useState } from 'react';
import { CircleCheck, Monitor, Moon, Sun } from 'lucide-react';

import { fa } from '@/messages/fa';
import { applyAppearance, writeAppearance } from '@/lib/appearance/client';
import { hapticFeedback, hapticsEnabled, setHapticsEnabled } from '@/lib/haptics';
import {
  normalizeAppearance,
  type AppearancePrefs,
  type FontScaleChoice,
  type ReducedMotionChoice,
  type ThemeChoice,
} from '@/modules/appearance/types';

type Option<T extends string> = { value: T; label: string; Icon?: typeof Sun };

const THEME_OPTIONS: Option<ThemeChoice>[] = [
  { value: 'system', label: fa.appearance.themeSystem, Icon: Monitor },
  { value: 'light', label: fa.appearance.themeLight, Icon: Sun },
  { value: 'dark', label: fa.appearance.themeDark, Icon: Moon },
];

const FONT_OPTIONS: Option<FontScaleChoice>[] = [
  { value: 'sm', label: fa.appearance.fontSm },
  { value: 'md', label: fa.appearance.fontMd },
  { value: 'lg', label: fa.appearance.fontLg },
];

const MOTION_OPTIONS: Option<ReducedMotionChoice>[] = [
  { value: 'system', label: fa.appearance.motionSystem },
  { value: 'reduce', label: fa.appearance.motionReduce },
];

function OptionsGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
  hint,
}: {
  legend: string;
  options: Option<T>[];
  value: T;
  onChange: (next: T) => void;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-body font-bold text-ink">{legend}</span>
      <div role="radiogroup" aria-label={legend} className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={value === opt.value}
            onClick={() => onChange(opt.value)}
            className={[
              'flex min-h-11 items-center gap-2 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
              value === opt.value
                ? 'border-indigo bg-indigo-wash text-indigo'
                : 'border-ink-faint bg-card text-ink-soft hover:border-ink-soft hover:text-ink',
            ].join(' ')}
          >
            {opt.Icon ? <opt.Icon aria-hidden className="size-4" /> : null}
            {opt.label}
          </button>
        ))}
      </div>
      {hint ? <p className="text-caption leading-[var(--leading-fa)] text-ink-soft">{hint}</p> : null}
    </div>
  );
}

export function AppearanceSettings({
  initial,
}: {
  initial: { theme: ThemeChoice; fontScale: FontScaleChoice; reducedMotion: ReducedMotionChoice };
}) {
  const [prefs, setPrefs] = useState<AppearancePrefs>({
    theme: initial.theme,
    fontScale: initial.fontScale,
    reducedMotion: initial.reducedMotion,
  });
  const [hapticsOn, setHapticsOn] = useState(true);
  const [saved, setSaved] = useState(false);
  const [failed, setFailed] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(false);

  useEffect(() => {
    // A choice made in another tab (or before hydration) wins over the server prop.
    try {
      const raw = {
        theme: window.localStorage.getItem('hanaso.theme.v1'),
        fontScale: window.localStorage.getItem('hanaso.fontScale.v1'),
        reducedMotion: window.localStorage.getItem('hanaso.reducedMotion.v1'),
      };
      if (raw.theme || raw.fontScale || raw.reducedMotion) {
        const next = normalizeAppearance(raw);
        setPrefs(next);
        applyAppearance(next);
      } else {
        applyAppearance({ theme: initial.theme, fontScale: initial.fontScale, reducedMotion: initial.reducedMotion });
      }
      setHapticsOn(hapticsEnabled());
    } catch {
      /* storage blocked — the server values stay */
    }
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
    // run once on mount: the initial props are the server's truth
  }, []);

  const update = (patch: Partial<AppearancePrefs>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    writeAppearance(next);
    applyAppearance(next);
    setSaved(false);
    setFailed(false);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      void fetch('/api/settings/prefs', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(next),
      })
        .then(async (res) => {
          const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
          if (!res.ok || !json?.ok) throw new Error('save failed');
          if (!mounted.current) return;
          setSaved(true);
          window.setTimeout(() => setSaved(false), 2500);
        })
        .catch(() => {
          if (!mounted.current) return;
          setFailed(true);
        });
    }, 350);
  };

  return (
    <div className="flex flex-col gap-6" data-appearance-settings>
      <OptionsGroup
        legend={fa.appearance.themeTitle}
        options={THEME_OPTIONS}
        value={prefs.theme}
        onChange={(theme) => update({ theme })}
        hint={fa.appearance.themeHint}
      />
      <OptionsGroup
        legend={fa.appearance.fontTitle}
        options={FONT_OPTIONS}
        value={prefs.fontScale}
        onChange={(fontScale) => update({ fontScale })}
        hint={fa.appearance.fontHint}
      />
      <div className="flex flex-col gap-2">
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
              aria-checked={hapticsOn === opt.value}
              onClick={() => {
                setHapticsOn(opt.value);
                setHapticsEnabled(opt.value);
                if (opt.value) hapticFeedback('success'); // the user just felt it work
              }}
              className={[
                'flex min-h-11 items-center gap-2 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
                hapticsOn === opt.value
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
      <OptionsGroup
        legend={fa.appearance.motionTitle}
        options={MOTION_OPTIONS}
        value={prefs.reducedMotion}
        onChange={(reducedMotion) => update({ reducedMotion })}
        hint={fa.appearance.motionHint}
      />
      <p role="status" aria-live="polite" className="min-h-5 text-caption">
        {saved ? (
          <span className="inline-flex items-center gap-1 font-bold text-success">
            <CircleCheck aria-hidden className="size-4" />
            {fa.appearance.saved}
          </span>
        ) : failed ? (
          <span className="font-bold text-error">{fa.appearance.saveFailed}</span>
        ) : null}
      </p>
    </div>
  );
}
