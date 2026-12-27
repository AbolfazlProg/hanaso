/**
 * HANASO — /admin (OWNER ADMIN PANEL 2026-12-27).
 * The main dashboard: honest user growth/activity counts + the 30-day
 * series chart + learning walk facts + the live service-health strip +
 * the production version. Every number comes from the shared read models
 * (the same services the APIs serve) — no fabrication, empty = explicit.
 */
import { fa } from '@/messages/fa';
import { dashboardCounts, dashboardSeries } from '@/modules/admin/services/dashboard';
import { systemHealth } from '@/modules/admin/services/system';
import {
  AdminPageHeader,
  AdminSection,
  Badge,
  EmptyState,
  SimpleSeriesChart,
  StatTile,
} from '@/modules/admin/ui/primitives';

export const dynamic = 'force-dynamic';

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default async function AdminDashboardPage() {
  const [counts, series, health] = await Promise.all([dashboardCounts(), dashboardSeries(30), systemHealth()]);

  const hasSeries = series.some((p) => p.newUsers > 0 || p.activeUsers > 0);

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.navDashboard}
        lead="نمای یک‌نگاهی هاناسو — همهٔ اعداد شمارش واقعی پایگاه‌دادهٔ تولیدی هستند."
        actions={
          <span className="flex items-center gap-2 text-caption text-ink-soft">
            <Badge tone={health.postgres.ok && health.boss.reachable ? 'success' : 'error'}>
              {health.postgres.ok && health.boss.reachable ? 'سرویس‌ها سالم' : 'بررسی لازم'}
            </Badge>
            <span>
              {fa.admin.productionVersion}:{' '}
              <span dir="ltr" className="font-bold">
                {health.web.version}
              </span>
            </span>
          </span>
        }
      />

      {/* users row */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatTile label={fa.admin.usersTotal} value={faNum(counts.users.total)} />
        <StatTile
          label={`${fa.admin.usersNew} (۷ روز)`}
          value={faNum(counts.users.new7d)}
          hint={`امروز: ${faNum(counts.users.newToday)} · ۳۰ روز: ${faNum(counts.users.new30d)}`}
        />
        <StatTile label={fa.admin.activeDaily} value={faNum(counts.active.today)} />
        <StatTile
          label={fa.admin.activeWeekly}
          value={faNum(counts.active.week)}
          hint={`${fa.admin.activeMonthly}: ${faNum(counts.active.month)}`}
        />
      </div>

      {/* growth chart + signups vs returning */}
      <AdminSection title={fa.admin.growthChart}>
        {hasSeries ? (
          <SimpleSeriesChart
            points={series.map((p) => ({ date: p.date, primary: p.activeUsers, secondary: p.newUsers }))}
            labels={{ primary: fa.admin.activeSeries, secondary: fa.admin.newUsersSeries }}
          />
        ) : (
          <EmptyState />
        )}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <StatTile
            label={`${fa.admin.signupsVsReturning} — ${fa.admin.fresh}`}
            value={faNum(counts.returning.ofWhichNew)}
          />
          <StatTile
            label={`${fa.admin.signupsVsReturning} — ${fa.admin.returning}`}
            value={faNum(counts.returning.ofWhichReturning)}
          />
        </div>
      </AdminSection>

      {/* learning walk */}
      <AdminSection title={fa.admin.learningStats}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatTile label={fa.admin.stationsStarted} value={faNum(counts.learning.stationsStarted)} />
          <StatTile label={fa.admin.stationsCompleted} value={faNum(counts.learning.stationsCompleted)} />
          <StatTile label={fa.admin.chaptersUnderstood} value={faNum(counts.learning.chaptersUnderstood)} />
          <StatTile
            label={fa.admin.eventsTotal}
            value={faNum(counts.events.total)}
            hint={`۷ روز: ${faNum(counts.events.last7d)}`}
          />
        </div>
      </AdminSection>

      {/* suspended accounts */}
      {counts.users.suspended > 0 && (
        <AdminSection title={fa.admin.suspendedUsers}>
          <p className="text-body text-ink">
            {faNum(counts.users.suspended)} حساب تعلیق شده است — فهرست کامل در بخش «کاربران» با فیلتر تعلیق‌شده.
          </p>
        </AdminSection>
      )}
    </div>
  );
}
