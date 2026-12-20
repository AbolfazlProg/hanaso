'use client';

/**
 * HANASO — the daily-goal + reminder settings (HOME-DASHBOARD CP-2).
 *
 * The goal law (owner order): the target counts VALID review ratings only
 * (Again/Hard/Good/Easy — skip/refresh never write a row, so they can
 * never count); reaching or missing the goal never touches FSRS; the goal
 * is NOT the streak (separate card, separate copy). The reminder needs an
 * active push subscription first (the notifications section above it).
 */
import { useEffect, useState } from 'react';
import { CircleCheck, Target } from 'lucide-react';
import { fa } from '@/messages/fa';
import { PUSH_STATE_EVENT } from './notification-setting';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

async function postPrefs(patch: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch('/api/settings/prefs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(patch),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function GoalReminderSettings({
  initialGoal,
  initialReminderEnabled,
  initialReminderHour,
}: {
  initialGoal: number | null;
  initialReminderEnabled: boolean;
  initialReminderHour: number;
}) {
  const [goal, setGoal] = useState<number | null>(initialGoal);
  const [custom, setCustom] = useState<string>(
    initialGoal && ![5, 10, 20].includes(initialGoal) ? String(initialGoal) : '',
  );
  const [goalSaved, setGoalSaved] = useState(false);
  const [goalFailed, setGoalFailed] = useState(false);
  const [notificationsReady, setNotificationsReady] = useState(false);
  const [reminderEnabled, setReminderEnabled] = useState(initialReminderEnabled);
  const [reminderHour, setReminderHour] = useState(initialReminderHour);
  const [reminderSaved, setReminderSaved] = useState(false);
  const [reminderFailed, setReminderFailed] = useState(false);

  /* the reminder controls unlock only with a live push subscription — the
   * same probe the notifications section runs (kept local: no prop plumbing,
   * re-probed on every mount). The notifications section ALSO broadcasts
   * `hanaso:push-state` on every subscribe/cancel, so the controls unlock
   * LIVE right after the learner turns notifications on — no reload. */
  useEffect(() => {
    (async () => {
      try {
        if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
        if (window.Notification?.permission !== 'granted') return;
        const reg = await navigator.serviceWorker.getRegistration('/sw.js');
        const sub = await reg?.pushManager.getSubscription();
        setNotificationsReady(!!sub);
      } catch {
        /* probe failures keep the reminder section locked — honest */
      }
    })();
    const onPushState = (e: Event) => {
      setNotificationsReady(Boolean((e as CustomEvent).detail?.subscribed));
    };
    window.addEventListener(PUSH_STATE_EVENT, onPushState);
    return () => window.removeEventListener(PUSH_STATE_EVENT, onPushState);
  }, []);

  const saveGoal = async (next: number | null) => {
    setGoal(next);
    setGoalSaved(false);
    setGoalFailed(false);
    if (await postPrefs({ dailyGoal: next })) setGoalSaved(true);
    else setGoalFailed(true);
  };

  const saveReminder = async (enabled: boolean, hour: number) => {
    setReminderEnabled(enabled);
    setReminderHour(hour);
    setReminderSaved(false);
    setReminderFailed(false);
    if (await postPrefs({ reminderEnabled: enabled, reminderHour: hour })) setReminderSaved(true);
    else setReminderFailed(true);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* ---- the daily goal ---- */}
      <div className="flex flex-col gap-2.5" data-settings-goal>
        <label className="flex items-center gap-2 text-small font-bold text-ink">
          <Target aria-hidden className="size-4 text-indigo" />
          {fa.settings.goalTitle}
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void saveGoal(null)}
            className={`h-11 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai ${
              goal === null
                ? 'border-indigo bg-indigo text-paper'
                : 'border-ink-faint bg-card text-ink hover:bg-surface-warm'
            }`}
          >
            {fa.settings.goalOff}
          </button>
          {fa.settings.goalPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => void saveGoal(preset)}
              className={`h-11 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai ${
                goal === preset
                  ? 'border-indigo bg-indigo text-paper'
                  : 'border-ink-faint bg-card text-ink hover:bg-surface-warm'
              }`}
            >
              {faNum(preset)}
            </button>
          ))}
          <span className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={500}
              inputMode="numeric"
              value={custom}
              placeholder={fa.settings.goalCustom}
              onChange={(e) => {
                setCustom(e.target.value);
                setGoalSaved(false);
              }}
              onBlur={() => {
                const n = Number(custom);
                if (custom !== '' && Number.isInteger(n) && n >= 1 && n <= 500) void saveGoal(n);
              }}
              className="h-11 w-24 rounded-md border-2 border-ink-faint bg-paper px-3 text-small text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              dir="ltr"
            />
          </span>
        </div>
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.settings.goalBody}</p>
        {goalSaved ? (
          <p className="flex items-center gap-1.5 text-small text-success">
            <CircleCheck aria-hidden className="size-4" />
            {fa.settings.goalSaved}
          </p>
        ) : null}
        {goalFailed ? <p className="text-small text-ink-soft">{fa.settings.goalFailed}</p> : null}
      </div>

      {/* ---- the daily reminder ---- */}
      <div className="flex flex-col gap-2.5" data-settings-reminder>
        <p className="text-small font-bold text-ink">{fa.settings.reminderTitle}</p>
        {notificationsReady ? (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void saveReminder(!reminderEnabled, reminderHour)}
              role="switch"
              aria-checked={reminderEnabled}
              className={`h-11 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai ${
                reminderEnabled
                  ? 'border-indigo bg-indigo text-paper'
                  : 'border-ink-faint bg-card text-ink hover:bg-surface-warm'
              }`}
            >
              {reminderEnabled ? fa.settings.reminderDisable : fa.settings.reminderEnable}
            </button>
            <label className="flex items-center gap-2 text-small text-ink">
              <span className="text-ink-soft">{fa.settings.reminderHourLabel}:</span>
              <select
                value={reminderHour}
                disabled={!reminderEnabled}
                onChange={(e) => void saveReminder(reminderEnabled, Number(e.target.value))}
                className="h-11 rounded-md border-2 border-ink-faint bg-paper px-3 text-small text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              >
                {Array.from({ length: 24 }, (_, h) => h).map((h) => (
                  <option key={h} value={h}>
                    {new Intl.DateTimeFormat('fa-IR', { hour: 'numeric', hour12: false }).format(
                      new Date(2026, 0, 1, h),
                    )}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : (
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">
            {fa.settings.reminderNeedsNotifications}
          </p>
        )}
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.settings.reminderBody}</p>
        {reminderSaved ? (
          <p className="flex items-center gap-1.5 text-small text-success">
            <CircleCheck aria-hidden className="size-4" />
            {fa.settings.reminderSaved}
          </p>
        ) : null}
        {reminderFailed ? <p className="text-small text-ink-soft">{fa.settings.reminderFailed}</p> : null}
      </div>
    </div>
  );
}
