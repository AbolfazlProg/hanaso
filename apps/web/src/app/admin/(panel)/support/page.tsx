/**
 * HANASO — /admin/support (OWNER ADMIN PANEL 2026-12-27).
 * The reports inbox with the resolve (close) action — sensitive, typed
 * word «بستن», audited; the learner's report text is never edited.
 */
import { fa } from '@/messages/fa';
import { listSupportReports } from '@/modules/admin/services/support';
import { AdminPageHeader, AdminSection, Badge, EmptyState, faDate, StatTile } from '@/modules/admin/ui/primitives';
import { ReportCard } from './report-card';

export const dynamic = 'force-dynamic';

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default async function AdminSupportPage() {
  const { rows, total, openCount } = await listSupportReports({ limit: 50 });

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.supportTitle}
        lead="گزارش‌های «گزارش مشکل» که کاربران ارسال کرده‌اند — متن گزارش هرگز تغییر نمی‌کند، فقط وضعیت‌گذاری می‌شود."
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatTile label={fa.admin.total} value={faNum(total)} />
        <StatTile label={fa.admin.openReports} value={faNum(openCount)} tone={openCount > 0 ? 'warning' : 'success'} />
      </div>

      {rows.length === 0 ? (
        <AdminSection title={fa.admin.supportTitle}>
          <EmptyState />
        </AdminSection>
      ) : (
        <div className="flex flex-col gap-4">
          {rows.map((report) => (
            <section key={report.id} className="rounded-md border-2 border-ink-faint bg-card p-5">
              <header className="mb-3 flex flex-wrap items-center gap-2 text-small">
                <Badge tone={report.status === 'open' ? 'warning' : 'success'}>
                  {report.status === 'open' ? 'باز' : 'بسته‌شده'}
                </Badge>
                <span className="font-bold">{report.username ?? report.userId}</span>
                <span dir="ltr" className="text-caption text-ink-soft">
                  {report.page}
                </span>
                <span className="ms-auto text-caption text-ink-soft">{faDate(report.createdAt)}</span>
              </header>
              <p className="whitespace-pre-wrap text-body text-ink">{report.description}</p>
              {report.tech && (
                <details className="mt-2">
                  <summary className="cursor-pointer text-caption font-bold text-ai">بافت فنی</summary>
                  <pre dir="ltr" className="mt-2 max-h-48 overflow-auto rounded bg-surface-warm p-3 text-micro">
                    {JSON.stringify(report.tech, null, 2)}
                  </pre>
                </details>
              )}
              {report.status === 'open' ? (
                <ReportCard reportId={report.id} />
              ) : (
                report.resolutionNote && (
                  <p className="mt-3 rounded-md bg-surface-warm px-3 py-2 text-small text-ink-soft">
                    یادداشت بستن: «{report.resolutionNote}» · {faDate(report.resolvedAt)}
                  </p>
                )
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
