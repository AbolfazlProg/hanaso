/**
 * HANASO — /admin/users (OWNER ADMIN PANEL 2026-12-27).
 * Server page + the client table (search box, status filter, pagination)
 * hitting GET /api/admin/users.
 */
import { fa } from '@/messages/fa';
import { listUsers } from '@/modules/admin/services/users';
import { AdminPageHeader, AdminSection } from '@/modules/admin/ui/primitives';
import { UsersTable } from './users-table';

export const dynamic = 'force-dynamic';

export default async function AdminUsersPage() {
  const initial = await listUsers({ limit: 25, offset: 0 });
  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={fa.admin.navUsers}
        lead="جست‌وجو بر اساس نام کاربری، ایمیل، نام نمایشی یا شناسهٔ کاربر."
      />
      <AdminSection title={`کل: ${new Intl.NumberFormat('fa-IR').format(initial.total)}`}>
        <UsersTable initial={initial} />
      </AdminSection>
    </div>
  );
}
