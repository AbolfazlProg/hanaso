/**
 * HANASO — /admin/announcements (OWNER ADMIN PANEL 2026-12-27).
 * The announcements desk: the composer (audience, schedule, preview) and
 * the history with delivery evidence.
 */
import { fa } from '@/messages/fa';
import { listAnnouncements } from '@/modules/admin/services/announcements';
import { AdminPageHeader, AdminSection, AdminTable, Badge, EmptyState, faDate } from '@/modules/admin/ui/primitives';
import { AnnouncementComposer } from './composer';

export const dynamic = 'force-dynamic';

const STATUS_TONES: Record<string, 'neutral' | 'info' | 'success' | 'warning' | 'error'> = {
  draft: 'neutral',
  scheduled: 'info',
  sending: 'warning',
  sent: 'success',
  failed: 'error',
};

const STATUS_LABELS: Record<string, string> = {
  draft: fa.admin.statusDraft,
  scheduled: fa.admin.statusScheduled,
  sending: fa.admin.statusSending,
  sent: fa.admin.statusSent,
  failed: fa.admin.statusFailed,
};

const AUDIENCE_LABELS: Record<string, string> = {
  all: fa.admin.audienceAll,
  active: fa.admin.audienceActive,
  inactive: fa.admin.audienceInactive,
  selected: fa.admin.audienceSelected,
};

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default async function AdminAnnouncementsPage() {
  const { rows } = await listAnnouncements({ limit: 50 });

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.announcementsTitle}
        lead="ارسال روی Web-Push (همان مسیر اثبات‌شدهٔ یادآورها) — تحویل هر کاربر در جدول اعلان ثبت می‌شود."
      />

      <AdminSection title={fa.admin.newAnnouncement}>
        <AnnouncementComposer />
      </AdminSection>

      <AdminSection title="تاریخچه">
        {rows.length === 0 ? (
          <EmptyState />
        ) : (
          <AdminTable head={['عنوان', 'مخاطب', 'وضعیت', fa.admin.lastRun, 'تحویل / کل', '']}>
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-3 py-2.5 font-bold">{row.title}</td>
                <td className="px-3 py-2.5 text-caption">{AUDIENCE_LABELS[row.audience] ?? row.audience}</td>
                <td className="px-3 py-2.5">
                  <Badge tone={STATUS_TONES[row.status] ?? 'neutral'}>{STATUS_LABELS[row.status] ?? row.status}</Badge>
                </td>
                <td className="px-3 py-2.5 text-caption whitespace-nowrap">
                  {faDate(row.sentAt ?? row.scheduledAt ?? row.createdAt)}
                </td>
                <td className="px-3 py-2.5 text-caption">
                  {row.sentCount === null
                    ? '—'
                    : `${faNum(row.deliveredCount ?? 0)} / ${faNum(row.sentCount)} · ناموفق ${faNum(row.failedCount ?? 0)}`}
                </td>
                <td dir="ltr" className="px-3 py-2.5 text-caption text-ink-faint">
                  {row.id.slice(0, 8)}
                </td>
              </tr>
            ))}
          </AdminTable>
        )}
      </AdminSection>
    </div>
  );
}
