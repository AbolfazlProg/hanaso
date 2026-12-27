/**
 * HANASO — /admin/notify (OWNER ADMIN PANEL 2026-12-27).
 * The email/notification/auth center: SMTP status (names of missing vars
 * ONLY — never values), Google OAuth, OTP outcomes, Web-Push distribution
 * and the security signals (rate-limit ledger).
 */
import { fa } from '@/messages/fa';
import { notifyAuthCenter } from '@/modules/admin/services/notify-auth';
import { AdminPageHeader, AdminSection, AdminTable, Badge, EmptyState, StatTile } from '@/modules/admin/ui/primitives';

export const dynamic = 'force-dynamic';

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default async function AdminNotifyPage() {
  const center = await notifyAuthCenter();

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.navNotify}
        lead="وضعیت زیرساخت‌های ارتباط با کاربران — فقط نام متغیرها، هرگز مقادیر."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <AdminSection title={fa.admin.smtpStatus}>
          <div className="flex flex-col gap-2 text-small">
            <p className="flex items-center gap-2">
              <span className="text-ink-soft">انتقال‌دهنده: </span>
              <b dir="ltr">{center.email.kind}</b>
              {center.email.configured ? (
                <Badge tone="success">{fa.admin.configured}</Badge>
              ) : (
                <Badge tone="error">{fa.admin.notConfigured}</Badge>
              )}
            </p>
            {!center.email.configured && center.email.missingVars.length > 0 && (
              <p className="text-caption text-error">
                {fa.admin.missingVars}: <span dir="ltr">{center.email.missingVars.join(' · ')}</span>
              </p>
            )}
          </div>
        </AdminSection>

        <AdminSection title={fa.admin.googleOauth}>
          <div className="flex flex-col gap-2 text-small">
            <p className="flex items-center gap-2">
              <span className="text-ink-soft">وضعیت: </span>
              {center.google.configured ? (
                <Badge tone="success">{fa.admin.configured}</Badge>
              ) : (
                <Badge tone="warning">{fa.admin.notConfigured}</Badge>
              )}
            </p>
            <p>
              حساب‌های متصل با گوگل: <b>{faNum(center.google.linkedIdentities)}</b>
            </p>
          </div>
        </AdminSection>
      </div>

      <AdminSection title={fa.admin.otpStats}>
        <div className="grid grid-cols-3 gap-3">
          <StatTile label={fa.admin.otpIssued} value={faNum(center.otp.issued7d)} />
          <StatTile label={fa.admin.otpConsumed} value={faNum(center.otp.consumed7d)} tone="success" />
          <StatTile label={fa.admin.otpExhausted} value={faNum(center.otp.exhausted7d)} tone="warning" />
        </div>
      </AdminSection>

      <AdminSection title={fa.admin.pushStatus}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <StatTile label={fa.admin.pushSubs} value={faNum(center.push.subscriptions)} />
          <StatTile label={fa.admin.pushLearners} value={faNum(center.push.learners)} />
          <StatTile label={fa.admin.reminderSends} value={faNum(center.push.reminderSends7d)} />
        </div>
        {center.push.byHost.length > 0 && (
          <div className="mt-3">
            <p className="mb-2 text-caption font-bold text-ink-soft">توزیع بر اساس سرویس Push:</p>
            <AdminTable head={['سرویس', 'اشتراک']}>
              {center.push.byHost.map((host) => (
                <tr key={host.host}>
                  <td dir="ltr" className="px-3 py-2 font-bold">
                    {host.host}
                  </td>
                  <td className="px-3 py-2">{faNum(host.count)}</td>
                </tr>
              ))}
            </AdminTable>
          </div>
        )}
      </AdminSection>

      <AdminSection title={fa.admin.securitySignals}>
        <p className="mb-3 text-small text-ink">
          کل رویدادهای محدودسازی نرخ (۷ روز): <b>{faNum(center.security.rateEvents7d)}</b> · گزارش‌های باز پشتیبانی:{' '}
          <b>{faNum(center.security.openSupportReports)}</b>
        </p>
        {center.security.topBuckets.length === 0 ? (
          <EmptyState note="هیچ رویداد محدودسازی نرخی در ۷ روز اخیر ثبت نشده است." />
        ) : (
          <AdminTable head={['محدوده', 'رویدادها']}>
            {center.security.topBuckets.map((bucket) => (
              <tr key={bucket.bucket}>
                <td dir="ltr" className="px-3 py-2 font-bold">
                  {bucket.bucket}
                </td>
                <td className="px-3 py-2">{faNum(bucket.count)}</td>
              </tr>
            ))}
          </AdminTable>
        )}
      </AdminSection>
    </div>
  );
}
