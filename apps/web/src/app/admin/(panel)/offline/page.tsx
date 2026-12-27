/**
 * HANASO — /admin/offline (OWNER ADMIN PANEL 2026-12-27).
 * The offline/sync center: the dedupe-ledger census (the real evidence of
 * offline work syncing back) + the honest «no stored evidence» markers.
 */
import { fa } from '@/messages/fa';
import { offlineCensus } from '@/modules/admin/services/offline';
import { AdminPageHeader, AdminSection, EmptyState, SimpleSeriesChart, StatTile } from '@/modules/admin/ui/primitives';

export const dynamic = 'force-dynamic';

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default async function AdminOfflinePage() {
  const census = await offlineCensus();
  const hasData = census.totalEvents > 0;

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.navOffline}
        lead="رویدادهای آفلاین با کلید یکتا دقیقاً یک‌بار شمرده می‌شوند — این همان دفتر ثبت واقعی همگام‌سازی است."
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatTile label="کل رویدادهای همگام‌شده" value={faNum(census.totalEvents)} />
        <StatTile label="کاربران دارای رویداد" value={faNum(census.distinctLearners)} />
        <StatTile label="grade" value={faNum(census.byAction.grade ?? 0)} />
        <StatTile label="grade-block" value={faNum(census.byAction['grade-block'] ?? 0)} />
      </div>

      <AdminSection title="حجم رویدادها (۱۴ روز)">
        {hasData ? (
          <SimpleSeriesChart
            points={census.last14d.map((d) => ({ date: d.date, primary: d.events }))}
            labels={{ primary: 'رویداد همگام‌شده' }}
          />
        ) : (
          <EmptyState />
        )}
      </AdminSection>

      <AdminSection title="وضعیت‌های بدون دفتر ثبت">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-md border-2 border-dashed border-ink-faint p-4 text-small">
            <p className="font-bold text-ink">عملیات‌های Pending</p>
            <p className="text-caption text-ink-soft">صف عملیات Pending سمت سرور ثبت نمی‌شود — داده‌ای موجود نیست.</p>
          </div>
          <div className="rounded-md border-2 border-dashed border-ink-faint p-4 text-small">
            <p className="font-bold text-ink">خطاهای دانلود درس</p>
            <p className="text-caption text-ink-soft">خطای دانلود درس ثبت نمی‌شود — داده‌ای موجود نیست.</p>
          </div>
          <div className="rounded-md border-2 border-dashed border-ink-faint p-4 text-small">
            <p className="font-bold text-ink">تعارض‌های Sync</p>
            <p className="text-caption text-ink-soft">
              تکرارها با کلید یکتا به‌صورت ذاتی حذف می‌شوند؛ ردیف تعارض ثبت نمی‌شود.
            </p>
          </div>
        </div>
      </AdminSection>
    </div>
  );
}
