/**
 * HANASO — /stats (HOME-DASHBOARD CP-4, 2026-12-20).
 *
 * The learner's DETAILED statistics — real numbers only, from the SAME
 * sources Home and the review engine read (the activity law, the one
 * review-stats source, the forecast). Laws (owner order):
 *  - 30-day activity history (reviews + stations per learner-local day);
 *  - hour-of-day review volume (the learner's OWN timezone);
 *  - per-category performance (vocab / kana / kanji / grammar / idiom +
 *    the honest legacy bucket) — real review counts with the Again/Hard
 *    share, never a fabricated mastery %;
 *  - stations completed, streak (current + longest), due/overdue now.
 * Home keeps a summary + this door (the progress card's stats door turns
 * real here). Every section renders its honest empty state on a source
 * failure — the page never fakes a number.
 */
import { ArrowRight, BarChart3, CalendarCheck2, Clock3, Flame, Target } from 'lucide-react';
import { SiteNav, resolveAccountDoor, resolveReviewDueCount } from '@/components/site-nav';
import { fa } from '@/messages/fa';
import { resolveLearnerId } from '@/lib/learner/server';
import { getDashboardActivityStore, getDashboardStatsStore, getLearnerPrefsStore } from '@/lib/poc/stores';
import { DEFAULT_LEARNER_TZ } from '@/modules/dashboard/day-law';
import { resolveDashboardStats, type DashboardStats } from '@/modules/dashboard/stats';

export const dynamic = 'force-dynamic';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

function Section({
  title,
  icon,
  children,
  hint,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <section className="flex flex-col gap-3 rounded-md border-2 border-ink-faint bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-h3 font-bold text-ink">
          {icon}
          {title}
        </h2>
        {hint ? <p className="text-caption text-ink-faint">{hint}</p> : null}
      </div>
      {children}
    </section>
  );
}

export default async function StatsPage() {
  const learnerId = await resolveLearnerId();
  let timezone = DEFAULT_LEARNER_TZ;
  try {
    timezone = (await getLearnerPrefsStore().get(learnerId)).timezone;
  } catch {
    /* a prefs outage falls back to the product default zone — honest */
  }

  const stats: DashboardStats | null = await resolveDashboardStats(learnerId, timezone, new Date(), {
    activityStore: getDashboardActivityStore(),
    statsStore: getDashboardStatsStore(),
  }).catch(() => null);

  const accountDoor = await resolveAccountDoor();
  const reviewDueCount = await resolveReviewDueCount();

  /* ——— the 30-day activity bars ——— */
  const days = stats?.days ?? [];
  const maxDay = Math.max(1, ...days.map((d) => d.reviews));
  const totalReviews = days.reduce((a, d) => a + d.reviews, 0);
  const totalStations = days.reduce((a, d) => a + d.stations, 0);

  /* ——— the hour-of-day bars (compact: only the real range, never 24 zeros) ——— */
  const hours = stats?.hours ?? [];
  const maxHour = Math.max(1, ...hours.map((h) => h.reviews));
  const hourFrom = hours.findIndex((h) => h.reviews > 0);
  const hourTo = hours.reduce((last, h, i) => (h.reviews > 0 ? i : last), -1);
  const hasHours = hourFrom >= 0;

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active={null}
        reviewDueCount={reviewDueCount}
      />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-4 pb-nav-safe pt-6 sm:px-6 md:pb-10">
        {/* ——— the page head ——— */}
        <header className="flex flex-col gap-1">
          <p className="text-caption font-bold uppercase tracking-[0.14em] text-ink-faint">{fa.stats.lead}</p>
          <h1 className="text-h1 font-black text-ink">{fa.stats.title}</h1>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.stats.subtitle}</p>
        </header>

        {!stats ? (
          <p className="rounded-md border border-error/40 bg-card px-4 py-3 text-small text-ink-soft">
            {fa.stats.outage}
          </p>
        ) : (
          <>
            {/* ——— استمرار: streak current + longest + the 30-day strip ——— */}
            <Section title={fa.stats.streakTitle} icon={<Flame aria-hidden className="size-5 text-indigo" />}>
              {stats.activity ? (
                <>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <p className="text-h2 font-black text-ink">{fa.home.streakDays(stats.activity.streakDays)}</p>
                    <p className="text-small text-ink-soft">
                      {fa.stats.longestStreak(faNum(stats.activity.longestStreakInWindow))}
                    </p>
                  </div>
                  <div className="flex items-end gap-1" role="img" aria-label={fa.stats.streakStripLabel}>
                    {stats.activity.calendar.slice(-30).map((day) => (
                      <span
                        key={day.dateKey}
                        aria-hidden
                        title={`${day.dateKey}: ${day.reviews + day.stations}`}
                        className={`flex-1 rounded-sm ${day.active ? 'bg-indigo' : 'bg-surface-warm'}`}
                        style={{
                          height: day.active
                            ? `${Math.max(10, Math.round(((day.reviews + day.stations) / maxDay) * 34))}px`
                            : '8px',
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-caption text-ink-faint">{fa.stats.streakStripHint}</p>
                </>
              ) : (
                <p className="text-small text-ink-soft">{fa.stats.sectionOutage}</p>
              )}
            </Section>

            {/* ——— فعالیت ۳۰ روزه ——— */}
            <Section
              title={fa.stats.activityTitle}
              icon={<CalendarCheck2 aria-hidden className="size-5 text-indigo" />}
              hint={fa.stats.activityWindow}
            >
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                <p className="text-h2 font-black text-ink">{fa.stats.activityReviews(faNum(totalReviews))}</p>
                <p className="text-small text-ink-soft">{fa.stats.activityStations(faNum(totalStations))}</p>
              </div>
              <div className="flex items-end gap-1" role="img" aria-label={fa.stats.activityChartLabel}>
                {days.map((day) => (
                  <span
                    key={day.dateKey}
                    aria-hidden
                    title={`${day.dateKey}: ${day.reviews}`}
                    className={`flex-1 rounded-sm ${
                      day.reviews > 0 ? 'bg-indigo' : day.stations > 0 ? 'bg-indigo/40' : 'bg-surface-warm'
                    }`}
                    style={{ height: `${Math.max(6, Math.round((day.reviews / maxDay) * 40))}px` }}
                  />
                ))}
              </div>
              <p className="text-caption text-ink-faint">{fa.stats.activityHint}</p>
            </Section>

            {/* ——— ساعت‌های مرور ——— */}
            <Section title={fa.stats.hoursTitle} icon={<Clock3 aria-hidden className="size-5 text-indigo" />}>
              {hasHours ? (
                <>
                  <div className="flex items-end gap-1" role="img" aria-label={fa.stats.hoursChartLabel}>
                    {hours.slice(hourFrom, hourTo + 1).map((h) => (
                      <span key={h.hour} className="flex flex-1 flex-col items-center gap-1">
                        <span
                          aria-hidden
                          className="w-full rounded-sm bg-indigo/70"
                          style={{ height: `${Math.max(6, Math.round((h.reviews / maxHour) * 36))}px` }}
                        />
                        <span aria-hidden className="text-caption text-ink-faint">
                          {new Intl.DateTimeFormat('fa-IR', { hour: 'numeric', hour12: false }).format(
                            new Date(2026, 0, 1, h.hour),
                          )}
                        </span>
                      </span>
                    ))}
                  </div>
                  <p className="text-caption text-ink-faint">{fa.stats.hoursHint}</p>
                </>
              ) : (
                <p className="text-small text-ink-soft">{fa.stats.hoursEmpty}</p>
              )}
            </Section>

            {/* ——— عملکرد دسته‌ها ——— */}
            <Section title={fa.stats.categoriesTitle} icon={<BarChart3 aria-hidden className="size-5 text-indigo" />}>
              <div className="flex flex-col gap-2.5">
                {stats.categories.map((cat) => (
                  <div
                    key={cat.key}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-md border border-ink-faint/60 px-3.5 py-3"
                    data-stats-category={cat.key}
                  >
                    <p className="text-body font-bold text-ink">{fa.stats.categories[cat.key]}</p>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-small text-ink-soft">
                      <span>{fa.stats.catReviews(faNum(cat.reviews))}</span>
                      {cat.reviews > 0 ? (
                        <span>{fa.stats.catAgainHard(faNum(cat.againHard), faNum(cat.reviews))}</span>
                      ) : null}
                      {cat.dueNow !== null && cat.dueNow > 0 ? <span>{fa.stats.catDue(faNum(cat.dueNow))}</span> : null}
                      {cat.cardsTotal !== null && cat.cardsTotal > 0 ? (
                        <span>{fa.stats.catCards(faNum(cat.cardsTotal))}</span>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-caption text-ink-faint">{fa.stats.categoriesHint}</p>
            </Section>

            {/* ——— ایستگاه‌ها و مرورهای امروز ——— */}
            <Section title={fa.stats.overviewTitle} icon={<Target aria-hidden className="size-5 text-indigo" />}>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-ink-faint/60 px-3.5 py-3">
                  <p className="text-caption text-ink-faint">{fa.stats.stationsCompleted}</p>
                  <p className="text-h2 font-black text-ink">
                    {stats.stationsCompleted !== null ? faNum(stats.stationsCompleted) : '—'}
                  </p>
                </div>
                <div className="rounded-md border border-ink-faint/60 px-3.5 py-3">
                  <p className="text-caption text-ink-faint">{fa.stats.dueNowLabel}</p>
                  <p className="text-h2 font-black text-ink">
                    {stats.forecast.dueNow !== null ? faNum(stats.forecast.dueNow) : '—'}
                  </p>
                </div>
                <div className="rounded-md border border-ink-faint/60 px-3.5 py-3">
                  <p className="text-caption text-ink-faint">{fa.stats.overdueLabel}</p>
                  <p className={`text-h2 font-black ${stats.forecast.overdue ? 'text-ink' : 'text-ink-soft'}`}>
                    {stats.forecast.overdue !== null ? faNum(stats.forecast.overdue) : '—'}
                  </p>
                </div>
              </div>
              <p className="text-caption text-ink-faint">{fa.stats.overviewHint}</p>
            </Section>

            {/* ——— the door back home ——— */}
            <div>
              <a
                href="/"
                className="inline-flex h-11 items-center gap-2 rounded-md border-2 border-ink-faint bg-card px-5 text-body font-bold text-ink transition-colors hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              >
                <ArrowRight aria-hidden className="size-4" />
                {fa.stats.backHome}
              </a>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
