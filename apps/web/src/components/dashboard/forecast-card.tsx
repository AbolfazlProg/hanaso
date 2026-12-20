/**
 * HANASO — the upcoming-reviews forecast card (HOME-DASHBOARD CP-3).
 *
 * SERVER component. The honesty laws:
 *  - every number is a REAL FSRS due projected onto the learner's OWN
 *    local days (a forecast, never a promise — the copy says so);
 *  - each Review Item counts ONCE (the one-card-per-item law; practice
 *    facets are never independent cards);
 *  - today's load (due-now + overdue) stays OUT of the future buckets —
 *    the backlog is never hidden inside «فردا»;
 *  - a store outage hides the whole card (degraded → null numbers),
 *    never a fake zero; read-only — FSRS is never touched.
 * Quiet visual: the existing cream/navy/white tokens, a 7-bar mini
 * chart, no gradients, no new decoration.
 */
import { CalendarClock } from 'lucide-react';
import { fa } from '@/messages/fa';
import type { ReviewForecast } from '@/modules/dashboard/forecast';

/** fa-IR digits for the counts (the product's number law). */
const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

export function ForecastCard({ forecast }: { forecast: ReviewForecast }) {
  if (forecast.degraded) return null; // outage → hidden, never faked

  const max = Math.max(1, ...forecast.days.map((d) => d.count));
  const empty = forecast.dueNow === 0 && forecast.next7Total === 0;

  return (
    <section
      aria-label={fa.home.forecastTitle}
      data-home-forecast
      className="rounded-md border-2 border-ink-faint bg-card p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full bg-surface-warm text-ink-soft"
          >
            <CalendarClock aria-hidden className="size-5" />
          </span>
          <div>
            <p className="text-caption font-bold uppercase tracking-[0.14em] text-ink-faint">{fa.home.forecastTitle}</p>
            <p className="text-h3 font-black text-ink">
              {fa.home.forecastHeadline(faNum(forecast.tomorrowTotal ?? 0))}
            </p>
          </div>
        </div>
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.home.forecastHint}</p>
      </div>

      {/* the 7-day mini bar chart — learner-local days, tomorrow first */}
      <div className="mt-4 flex items-end justify-between gap-1.5" role="img" aria-label={fa.home.forecastChartLabel}>
        {forecast.days.map((day, i) => (
          <div key={day.dateKey} className="flex flex-1 flex-col items-center gap-1.5">
            <span
              aria-hidden
              className={`w-full rounded-sm ${i === 0 ? 'bg-indigo' : 'bg-indigo/30'}`}
              style={{ height: `${Math.max(6, Math.round((day.count / max) * 44))}px` }}
            />
            <span aria-hidden className="text-caption text-ink-soft">
              {day.label}
            </span>
          </div>
        ))}
      </div>

      {/* the honest summary row: totals as a forecast, not a guarantee */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-small text-ink-soft">
        {forecast.dueNow !== null && forecast.dueNow > 0 ? (
          <span>
            {fa.home.forecastDueNow(faNum(forecast.dueNow))}
            {forecast.overdue ? (
              <span className="text-ink-soft"> · {fa.home.forecastOverdue(faNum(forecast.overdue))}</span>
            ) : null}
          </span>
        ) : null}
        {forecast.dueLaterToday ? <span>{fa.home.forecastLaterToday(faNum(forecast.dueLaterToday))}</span> : null}
        <span>{fa.home.forecast3Days(faNum(forecast.next3Total ?? 0))}</span>
        <span>{fa.home.forecast7Days(faNum(forecast.next7Total ?? 0))}</span>
        {empty ? <span>{fa.home.forecastAllClear}</span> : null}
      </div>
    </section>
  );
}
