/**
 * HANASO — the upcoming-reviews forecast card (HOME-DASHBOARD CP-3 · OWNER
 * UI/UX PASS 2026-12-20).
 *
 * SERVER component. The honesty laws (UNCHANGED — the data source is the
 * REAL FSRS dues, read-only):
 *  - every number is a REAL FSRS due projected onto the learner's OWN
 *    local days (a forecast, never a promise — the copy says so);
 *  - each Review Item counts ONCE (the one-card-per-item law; practice
 *    facets are never independent cards);
 *  - today's load (due-now + overdue) stays OUT of the future buckets —
 *    the backlog is never hidden inside «فردا»;
 *  - a store outage hides the whole card (degraded → null numbers),
 *    never a fake zero; read-only — FSRS is never touched.
 *
 * OWNER UI/UX PASS — the layout law (the old «۱ کارت برای فردا» headline
 * wrapped into stacked words on narrow phones): the tomorrow count is a
 * BIG single-line number with a short label beside it; 3-day and 7-day
 * totals are compact comparable chips under the chart; tomorrow = 0
 * renders the natural sentence «فردا کارت موعدداری نداری» — never a
 * giant meaningless ۰ headline.
 */
import { CalendarClock } from 'lucide-react';
import { fa } from '@/messages/fa';
import type { ReviewForecast } from '@/modules/dashboard/forecast';

/** fa-IR digits for the counts (the product's number law). */
const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

export function ForecastCard({ forecast }: { forecast: ReviewForecast }) {
  if (forecast.degraded) return null; // outage → hidden, never faked

  const max = Math.max(1, ...forecast.days.map((d) => d.count));
  const tomorrow = forecast.tomorrowTotal ?? 0;
  const empty = forecast.dueNow === 0 && forecast.next7Total === 0;

  return (
    <section
      aria-label={fa.home.forecastTitle}
      data-home-forecast
      className="rounded-md border-2 border-ink-faint bg-card p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full bg-surface-warm text-ink-soft"
          >
            <CalendarClock aria-hidden className="size-5" />
          </span>
          <p className="text-caption font-bold uppercase tracking-[0.14em] text-ink-faint">{fa.home.forecastTitle}</p>
        </div>
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.home.forecastHint}</p>
      </div>

      {/* the tomorrow count — ONE line: a big number + a short label that
       * never wraps apart (the zero state renders the natural sentence). */}
      <div className="mt-3 flex items-baseline gap-3">
        {tomorrow > 0 ? (
          <>
            <span
              data-forecast-tomorrow
              className="text-h2 font-black leading-none text-ink"
              aria-label={fa.home.forecastTomorrowLabel}
            >
              {faNum(tomorrow)}
            </span>
            <span className="text-body font-bold text-ink">{fa.home.forecastTomorrowLabel}</span>
          </>
        ) : (
          <p data-forecast-tomorrow className="text-h3 font-black text-ink">
            {fa.home.forecastTomorrowZero}
          </p>
        )}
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

      {/* the 3-day / 7-day comparable chips — the compact summary row */}
      <div className="mt-4 flex flex-wrap items-center gap-2" data-forecast-chips>
        <span className="rounded-sm bg-surface-warm px-2.5 py-1 text-caption font-bold text-ink-soft">
          {fa.home.forecastDays3(faNum(forecast.next3Total ?? 0))}
        </span>
        <span className="rounded-sm bg-surface-warm px-2.5 py-1 text-caption font-bold text-ink-soft">
          {fa.home.forecastDays7(faNum(forecast.next7Total ?? 0))}
        </span>
      </div>

      {/* the honest summary row: today's real backlog, never hidden */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-small text-ink-soft">
        {forecast.dueNow !== null && forecast.dueNow > 0 ? (
          <span>
            {fa.home.forecastDueNow(faNum(forecast.dueNow))}
            {forecast.overdue ? (
              <span className="text-ink-soft"> · {fa.home.forecastOverdue(faNum(forecast.overdue))}</span>
            ) : null}
          </span>
        ) : null}
        {forecast.dueLaterToday ? <span>{fa.home.forecastLaterToday(faNum(forecast.dueLaterToday))}</span> : null}
        {empty ? <span>{fa.home.forecastAllClear}</span> : null}
      </div>
    </section>
  );
}
