/**
 * HANASO — /admin/system (OWNER ADMIN PANEL 2026-12-27).
 * Live health probes: the web process, postgres, pg-boss queues/jobs and
 * the backup status — plus the audit ledger (the accountability surface).
 */
import { fa } from '@/messages/fa';
import { systemHealth } from '@/modules/admin/services/system';
import { listAdminAudit, AUDIT_ACTION_LABELS } from '@/modules/admin/audit';
import { AdminPageHeader, AdminSection, AdminTable, Badge, EmptyState, faDate } from '@/modules/admin/ui/primitives';

export const dynamic = 'force-dynamic';

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

function uptimeText(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${faNum(days)} روز · ${faNum(hours)} ساعت · ${faNum(minutes)} دقیقه`;
}

export default async function AdminSystemPage() {
  const [health, audit] = await Promise.all([systemHealth(), listAdminAudit({ limit: 30 })]);

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.systemTitle}
        lead="پروب‌های زنده از دل فرایند در حال اجرا — بدون هیچ Agent جانبی."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <AdminSection title={fa.admin.webProcess} actions={<Badge tone="success">زنده</Badge>}>
          <div className="flex flex-col gap-2 text-small">
            <p>
              نسخه: <b dir="ltr">{health.web.version}</b> · کامیت: <b dir="ltr">{health.web.commitSha.slice(0, 8)}</b>
            </p>
            <p>
              {fa.admin.uptime}: <b>{uptimeText(health.web.uptimeSec)}</b>
            </p>
            <p>
              Node: <b dir="ltr">{health.web.nodeVersion}</b> · حافظه: <b>{faNum(health.web.rssMb)} MB</b>
            </p>
          </div>
        </AdminSection>

        <AdminSection
          title={fa.admin.postgres}
          actions={
            <Badge tone={health.postgres.ok ? 'success' : 'error'}>{health.postgres.ok ? 'در دسترس' : 'قطع'}</Badge>
          }
        >
          <div className="flex flex-col gap-2 text-small">
            <p>
              تأخیر کوئری:{' '}
              <b dir="ltr">{health.postgres.latencyMs !== null ? `${health.postgres.latencyMs} ms` : '—'}</b>
            </p>
            <p>
              اندازهٔ دیتابیس: <b dir="ltr">{health.postgres.databaseSize ?? '—'}</b>
            </p>
            <p>
              {fa.admin.connections}: <b dir="ltr">{health.postgres.activeConnections ?? '—'}</b>
            </p>
          </div>
        </AdminSection>
      </div>

      <AdminSection
        title={fa.admin.bossQueues}
        actions={
          <Badge tone={health.boss.reachable ? 'success' : 'error'}>
            {health.boss.reachable
              ? `فعال ${faNum(health.boss.activeJobs)} · صف ${faNum(health.boss.createdJobs)}`
              : 'در دسترس نیست'}
          </Badge>
        }
      >
        <AdminTable head={['صف', 'زمان‌بندی', fa.admin.lastRun, 'وضعیت آخرین اجرا', 'شکست ۳۰روز']}>
          {health.boss.queues.map((queue) => (
            <tr key={queue.name}>
              <td dir="ltr" className="px-3 py-2.5 font-bold">
                {queue.name}
              </td>
              <td dir="ltr" className="px-3 py-2.5 text-caption">
                {queue.cron}
              </td>
              <td className="px-3 py-2.5 text-caption whitespace-nowrap">{faDate(queue.lastRunAt)}</td>
              <td className="px-3 py-2.5">
                {queue.lastState === null ? (
                  <Badge>بدون اجرا</Badge>
                ) : queue.lastState === 'completed' ? (
                  <Badge tone="success">{queue.lastState}</Badge>
                ) : (
                  <Badge tone="error">{queue.lastState}</Badge>
                )}
              </td>
              <td className="px-3 py-2.5">
                {queue.failed30d > 0 ? <Badge tone="warning">{faNum(queue.failed30d)}</Badge> : '۰'}
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminSection>

      <AdminSection title={fa.admin.backupStatus}>
        <div className="flex flex-col gap-2 text-small">
          <p>
            {fa.admin.lastRun}: <b>{faDate(health.backup.lastRunAt)}</b> ·{' '}
            {health.backup.lastState ? (
              <Badge tone={health.backup.lastState === 'completed' ? 'success' : 'error'}>
                {health.backup.lastState}
              </Badge>
            ) : (
              <Badge>{fa.admin.never}</Badge>
            )}
          </p>
          <p>
            زمان‌بندی: <b dir="ltr">{health.backup.nextScheduledCron ?? '—'}</b> (به‌وقت تهران) · نگهداری: پاک‌سازی
            خودکار توسط Worker
          </p>
        </div>
      </AdminSection>

      <AdminSection title={fa.admin.auditTitle}>
        {audit.rows.length === 0 ? (
          <EmptyState />
        ) : (
          <AdminTable
            head={[
              fa.admin.auditWhen,
              fa.admin.auditAction,
              fa.admin.auditTarget,
              fa.admin.auditActor,
              fa.admin.auditDevice,
              fa.admin.auditIp,
            ]}
          >
            {audit.rows.map((row) => (
              <tr key={row.id}>
                <td className="px-3 py-2.5 text-caption whitespace-nowrap">{faDate(row.createdAt)}</td>
                <td className="px-3 py-2.5 font-bold">{AUDIT_ACTION_LABELS[row.action] ?? row.action}</td>
                <td dir="ltr" className="px-3 py-2.5 text-caption">
                  {row.targetId?.slice(0, 12) ?? '—'}
                </td>
                <td dir="ltr" className="px-3 py-2.5 text-caption">
                  {row.actorUserId.slice(0, 8)}
                </td>
                <td className="px-3 py-2.5 text-caption">{row.deviceLabel ?? '—'}</td>
                <td dir="ltr" className="px-3 py-2.5 text-caption">
                  {row.ipPrefix ?? '—'}
                </td>
              </tr>
            ))}
          </AdminTable>
        )}
      </AdminSection>
    </div>
  );
}
