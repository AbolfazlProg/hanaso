'use client';

/**
 * HANASO — the timezone setting (HOME-DASHBOARD CP-1, 2026-12-20).
 *
 * The learner's day-law timezone — the base of the streak, the daily goal
 * and the review forecast. Server-persisted through /api/settings/prefs
 * (survives refresh and re-login — it is per LEARNER, not per device). The
 * select offers trusted IANA zones; the «use this device's zone» button
 * reads the browser's own zone — one explicit save, no silent geolocation.
 */
import { useEffect, useState } from 'react';
import { CircleCheck } from 'lucide-react';
import { fa } from '@/messages/fa';

export function TimezoneSetting({ initialTimezone, tzChoices }: { initialTimezone: string; tzChoices: string[] }) {
  const [timezone, setTimezone] = useState(initialTimezone);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deviceTz, setDeviceTz] = useState<string | null>(null);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && tz !== timezone && tzChoices.includes(tz)) setDeviceTz(tz);
    } catch {
      /* the browser hides its zone — the select alone is enough */
    }
  }, []);

  const save = async (nextTz: string) => {
    setSaving(true);
    setSaved(false);
    setError(false);
    setTimezone(nextTz);
    try {
      const res = await fetch('/api/settings/prefs', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ timezone: nextTz }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSaved(true);
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-2.5" data-settings-timezone>
      <label className="flex flex-col gap-1.5">
        <span className="text-small font-bold text-ink">{fa.settings.tzTitle}</span>
        <select
          value={timezone}
          disabled={saving}
          onChange={(e) => {
            void save(e.target.value);
          }}
          className="h-11 rounded-md border-2 border-ink-faint bg-paper px-3 text-body text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        >
          {[...new Set([timezone, ...tzChoices])].map((tz) => (
            <option key={tz} value={tz} dir="ltr">
              {tz}
            </option>
          ))}
        </select>
      </label>
      <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.settings.tzBody}</p>
      {deviceTz ? (
        <button
          type="button"
          disabled={saving}
          onClick={() => void save(deviceTz)}
          className="h-11 w-fit rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        >
          {fa.settings.tzUseDevice} ({deviceTz})
        </button>
      ) : null}
      {saved ? (
        <p className="flex items-center gap-1.5 text-small text-success">
          <CircleCheck aria-hidden className="size-4" />
          {fa.settings.tzSaved}
        </p>
      ) : null}
      {error ? <p className="text-small text-ink-soft">{fa.settings.tzSaveFailed}</p> : null}
    </div>
  );
}
