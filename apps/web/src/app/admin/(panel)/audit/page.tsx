/**
 * HANASO — /admin/audit (OWNER ADMIN PANEL 2026-12-27).
 * The full audit ledger with pagination — every owner mutation, gate event
 * and denied attempt, newest first.
 */
import { fa } from '@/messages/fa';
import { listAdminAudit, AUDIT_ACTION_LABELS } from '@/modules/admin/audit';
import { AdminPageHeader, AdminSection, AdminTable, Badge, EmptyState, faDate } from '@/modules/admin/ui/primitives';

export const dynamic = 'force-dynamic';

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default async function AdminAuditPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const params = await searchParams;
  const page = Math.max(0, Number(params.page ?? '0') || 0);
  const pageSize = 50;
  const { rows, total } = await listAdminAudit({ limit: pageSize, offset: page * pageSize });
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.auditTitle}
        lead="همهٔ اقدامات مدیریتی، رخدادهای دروازه و دسترسی‌های ردشده — فقط خواندنی."
      />

      <AdminSection title={`مجموع: ${faNum(total)}`}>
        {rows.length === 0 ? (
          <EmptyState />
        ) : (
          <AdminTable
            head={[
              fa.admin.auditWhen,
              fa.admin.auditAction,
              fa.admin.auditTarget,
              'نقش',
              fa.admin.auditDevice,
              fa.admin.auditIp,
              'جزئیات',
            ]}
          >
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-3 py-2.5 text-caption whitespace-nowrap">{faDate(row.createdAt)}</td>
                <td className="px-3 py-2.5 font-bold">{AUDIT_ACTION_LABELS[row.action] ?? row.action}</td>
                <td dir="ltr" className="px-3 py-2.5 text-caption">
                  {row.targetId?.slice(0, 14) ?? '—'}
                </td>
                <td className="px-3 py-2.5">
                  <Badge tone={row.action.includes('denied') || row.action.includes('failed') ? 'error' : 'neutral'}>
                    {row.actorRole}
                  </Badge>
                </td>
                <td className="px-3 py-2.5 text-caption">{row.deviceLabel ?? '—'}</td>
                <td dir="ltr" className="px-3 py-2.5 text-caption">
                  {row.ipPrefix ?? '—'}
                </td>
                <td dir="ltr" className="max-w-56 truncate px-3 py-2.5 text-caption text-ink-soft">
                  {row.details ? JSON.stringify(row.details) : '—'}
                </td>
              </tr>
            ))}
          </AdminTable>
        )}
        {totalPages > 1 && (
          <nav className="mt-3 flex items-center justify-between text-caption text-ink-soft" aria-label="صفحه‌بندی">
            <a
              href={`/admin/audit?page=${Math.max(0, page - 1)}`}
              aria-disabled={page === 0}
              className={`rounded border-2 border-ink-faint px-2 py-1 ${page === 0 ? 'pointer-events-none opacity-40' : ''}`}
            >
              قبلی
            </a>
            <span>
              صفحهٔ {faNum(page + 1)} از {faNum(totalPages)}
            </span>
            <a
              href={`/admin/audit?page=${Math.min(totalPages - 1, page + 1)}`}
              aria-disabled={page + 1 >= totalPages}
              className={`rounded border-2 border-ink-faint px-2 py-1 ${page + 1 >= totalPages ? 'pointer-events-none opacity-40' : ''}`}
            >
              بعدی
            </a>
          </nav>
        )}
      </AdminSection>
    </div>
  );
}
