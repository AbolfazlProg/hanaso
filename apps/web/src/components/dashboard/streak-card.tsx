/**
 * HANASO — the learning-streak card (HOME-DASHBOARD CP-1, 2026-12-20).
 *
 * SERVER component (no client JS): the streak number + the recent-activity
 * calendar strip, rendered from the real-activity law (revlogs + real
 * station completions — never logins/views). Tone law (owner order):
 * honest, quiet, non-punitive — no red, no «شکست», no guilt copy. A quiet
 * day is a muted dot; today shows a ring; the copy either confirms the
 * chain or invites the FIRST action of today.
 */
import { Flame } from 'lucide-react';
import { fa } from '@/messages/fa';
import type { LearnerActivity } from '@/modules/dashboard/activity';

/** fa-IR weekday letter for a date key (the key IS a local calendar day). */
function faWeekdayShort(dateKey: string): string {
  // Mid-day instant of that calendar day (fixed +03:30 render — a date key is
  // already a local day; the weekday letter can never shift).
  const ts = new Date(`${dateKey}T12:00:00+03:30`);
  return new Intl.DateTimeFormat('fa-IR', { weekday: 'narrow' }).format(ts);
}

export function StreakCard({ activity }: { activity: LearnerActivity | null }) {
  if (!activity) return null; // store outage — the card hides, never fakes

  const last7 = activity.calendar.slice(-7);
  const anyEverActive = activity.calendar.some((day) => day.active);
  const streakLabel = activity.streakDays === 1 ? fa.home.streakDaysOne : fa.home.streakDays(activity.streakDays);

  const statusLine = activity.endsToday
    ? fa.home.streakTodayDone
    : anyEverActive
      ? fa.home.streakKeepToday
      : fa.home.streakStartToday;

  return (
    <section aria-label={fa.home.streakTitle} className="rounded-md border-2 border-ink-faint bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className={`grid size-11 shrink-0 place-items-center rounded-full ${
              activity.streakDays > 0 ? 'bg-indigo text-paper' : 'bg-surface-warm text-ink-soft'
            }`}
          >
            <Flame aria-hidden className="size-5" />
          </span>
          <div>
            <p className="text-caption font-bold uppercase tracking-[0.14em] text-ink-faint">{fa.home.streakTitle}</p>
            <p className="text-h3 font-black text-ink">{streakLabel}</p>
          </div>
        </div>
        <p className="hidden max-w-56 text-small leading-[var(--leading-fa)] text-ink-soft sm:block">{statusLine}</p>
      </div>

      {/* the recent-activity calendar — quiet dots, one week */}
      <div className="mt-4 flex items-end justify-between gap-1.5" role="img" aria-label={fa.home.streakLastDays}>
        {last7.map((day, i) => {
          const isToday = i === last7.length - 1;
          return (
            <span
              key={day.dateKey}
              title={`${faWeekdayShort(day.dateKey)} · ${day.active ? fa.home.streakDayActive : fa.home.streakDayQuiet}`}
              className={`flex h-9 flex-1 items-center justify-center rounded-full text-caption font-bold ${
                day.active
                  ? 'bg-indigo text-paper'
                  : isToday
                    ? 'border-2 border-dashed border-ink-faint bg-surface-warm text-ink-faint'
                    : 'bg-surface-warm text-ink-faint'
              }`}
            >
              {faWeekdayShort(day.dateKey)}
            </span>
          );
        })}
      </div>

      <p className="mt-3 text-small leading-[var(--leading-fa)] text-ink-soft sm:hidden">{statusLine}</p>
    </section>
  );
}
