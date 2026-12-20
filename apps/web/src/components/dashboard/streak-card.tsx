/**
 * HANASO — the learning-streak card (HOME-DASHBOARD CP-1 · OWNER UI/UX PASS
 * 2026-12-20).
 *
 * SERVER component (no client JS): the streak number + the CURRENT PERSIAN
 * WEEK strip, rendered from the real-activity law (revlogs + real station
 * completions — never logins/views). Tone law (owner order): honest, quiet,
 * non-punitive — no red, no «شکست», no guilt copy.
 *
 * OWNER UI/UX PASS — the week law: the strip shows شنبه→جمعه of THIS week
 * (never a rolling 7-day window — the owner's «which day is which»
 * readability order), and every day is visually self-explanatory:
 *   - an ACTIVE day: filled navy (letter in paper);
 *   - TODAY with activity: filled navy + a solid ring (the day is DONE);
 *   - TODAY still quiet: an indigo dashed ring on a wash — clearly «today,
 *     waiting for you», never a failure look;
 *   - a past quiet day: quiet sand, faint letter;
 *   - a future day of this week: bare outline, faintest letter (nothing
 *     happened YET — no judgment, no fake data).
 * Tooltips carry the full fa weekday name + the honest state.
 */
import { Flame } from 'lucide-react';
import { fa } from '@/messages/fa';
import type { LearnerActivity } from '@/modules/dashboard/activity';
import { faWeekdayLetter, faWeekdayName, isFutureDayKey, persianWeekKeys } from '@/modules/dashboard/day-law';

export function StreakCard({ activity }: { activity: LearnerActivity | null }) {
  if (!activity) return null; // store outage — the card hides, never fakes

  const todayKey = activity.calendar[activity.calendar.length - 1]?.dateKey;
  if (!todayKey) return null;

  const byKey = new Map(activity.calendar.map((day) => [day.dateKey, day]));
  const week = persianWeekKeys(todayKey); // شنبه → جمعه of THIS week
  const anyEverActive = activity.calendar.some((day) => day.active);
  const streakLabel = activity.streakDays === 1 ? fa.home.streakDaysOne : fa.home.streakDays(activity.streakDays);

  const statusLine = activity.endsToday
    ? fa.home.streakTodayDone
    : anyEverActive
      ? fa.home.streakKeepToday
      : fa.home.streakStartToday;

  return (
    <section aria-label={fa.home.streakTitle} className="rounded-md border-2 border-ink-faint bg-card p-4 sm:p-6">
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

      {/* the CURRENT Persian week (شنبه…جمعه, RTL: شنبه rightmost) — every
       * day self-explanatory: filled = active · ringed = today · sand =
       * past quiet · outline = not yet. */}
      <div
        className="mt-4 flex items-end justify-between gap-1.5"
        role="img"
        aria-label={fa.home.streakWeekAria}
        data-streak-week
      >
        {week.map((key) => {
          const isToday = key === todayKey;
          const isFuture = isFutureDayKey(key, todayKey);
          const active = byKey.get(key)?.active ?? false;
          const letter = faWeekdayLetter(key);
          const stateText = isFuture
            ? fa.home.streakDayFuture
            : active
              ? fa.home.streakDayActive
              : fa.home.streakDayQuiet;

          const chipClass = isToday
            ? active
              ? // today AND already active — filled + solid ring
                'bg-indigo text-paper outline-2 outline-offset-2 outline-indigo'
              : // today, still quiet — the dashed «waiting for you» ring
                'border-2 border-dashed border-indigo bg-indigo-wash text-indigo'
            : active
              ? 'bg-indigo text-paper'
              : isFuture
                ? // a future day of this week — bare, faintest (no judgment)
                  'border border-ink-faint/30 text-ink-faint/70'
                : 'bg-surface-warm text-ink-faint';

          return (
            <span
              key={key}
              title={`${faWeekdayName(key)} · ${isToday ? fa.home.streakTodayChip : stateText}`}
              data-streak-day={isToday ? 'today' : active ? 'active' : isFuture ? 'future' : 'quiet'}
              className={`flex h-9 flex-1 items-center justify-center rounded-full text-caption font-bold ${chipClass}`}
            >
              {letter}
            </span>
          );
        })}
      </div>

      <p className="mt-3 text-small leading-[var(--leading-fa)] text-ink-soft sm:hidden">{statusLine}</p>
    </section>
  );
}
