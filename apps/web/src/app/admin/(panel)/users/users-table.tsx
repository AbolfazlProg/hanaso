/**
 * HANASO — the users table (client, OWNER ADMIN PANEL 2026-12-27).
 * Search + status filter + pagination against /api/admin/users; rows link
 * to the profile. Suspended accounts are visually flagged (dual-channel:
 * badge + label, never color alone).
 */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';

import { fa } from '@/messages/fa';
import type { AdminUserRow } from '@/modules/admin/services/users';
import { AdminTable, Badge, EmptyState, faDate } from '@/modules/admin/ui/primitives';

type ListResult = { rows: AdminUserRow[]; total: number };

export function UsersTable({ initial }: { initial: ListResult }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<'all' | 'active' | 'suspended'>('all');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<ListResult>(initial);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(
      async () => {
        setBusy(true);
        try {
          const params = new URLSearchParams({ limit: '25', offset: String(page * 25), status });
          if (q.trim().length > 0) params.set('q', q.trim());
          const res = await fetch(`/api/admin/users?${params}`, { signal: controller.signal });
          if (res.ok) {
            const body = (await res.json()) as { ok: boolean; data: ListResult };
            if (body.ok) setData(body.data);
          }
        } catch {
          /* aborted or offline — keep the last data */
        } finally {
          setBusy(false);
        }
      },
      q ? 350 : 0,
    );
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [q, status, page]);

  const pageSize = 25;
  const totalPages = Math.max(1, Math.ceil(data.total / pageSize));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-56 flex-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute inset-y-0 start-2.5 my-auto size-4 text-ink-faint"
          />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
            placeholder={fa.admin.searchUsers}
            className="w-full rounded-md border-2 border-ink-faint bg-card px-8 py-2 text-small text-ink outline-none focus:border-indigo"
          />
        </label>
        <div
          className="flex gap-1 rounded-md border-2 border-ink-faint bg-card p-1"
          role="group"
          aria-label="فیلتر وضعیت"
        >
          {(['all', 'active', 'suspended'] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setStatus(value);
                setPage(0);
              }}
              aria-pressed={status === value}
              className={`rounded px-2.5 py-1 text-caption font-bold ${
                status === value ? 'bg-indigo text-paper' : 'text-ink hover:bg-surface-sunken'
              }`}
            >
              {value === 'all' ? 'همه' : value === 'active' ? fa.admin.activeUser : fa.admin.suspendedUser}
            </button>
          ))}
        </div>
      </div>

      {data.rows.length === 0 ? (
        <EmptyState note="کاربری با این جست‌وجو پیدا نشد." />
      ) : (
        <AdminTable
          head={[fa.admin.username, fa.admin.email, fa.admin.registeredAt, fa.admin.lastActivity, fa.admin.status, '']}
        >
          {data.rows.map((user) => (
            <tr key={user.id} className="hover:bg-indigo-wash/40">
              <td className="px-3 py-2.5 font-bold">
                {user.username ?? <span className="font-normal text-ink-faint">—</span>}
                {user.displayName && <span className="block text-caption text-ink-soft">{user.displayName}</span>}
              </td>
              <td dir="ltr" className="px-3 py-2.5 text-caption">
                {user.email ?? '—'}
              </td>
              <td className="px-3 py-2.5 text-caption whitespace-nowrap">{faDate(user.createdAt)}</td>
              <td className="px-3 py-2.5 text-caption whitespace-nowrap">{faDate(user.lastActivityAt)}</td>
              <td className="px-3 py-2.5">
                {user.suspendedAt ? (
                  <Badge tone="error">{fa.admin.suspendedUser}</Badge>
                ) : (
                  <Badge tone="success">{fa.admin.activeUser}</Badge>
                )}
              </td>
              <td className="px-3 py-2.5">
                <Link
                  href={`/admin/users/${user.id}`}
                  className="rounded px-2 py-1 text-caption font-bold text-ai hover:bg-indigo-wash"
                >
                  جزئیات
                </Link>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}

      {/* pagination */}
      <div className="flex items-center justify-between text-caption text-ink-soft">
        <span>
          {busy
            ? fa.admin.loading
            : `نمایش ${data.rows.length} از ${new Intl.NumberFormat('fa-IR').format(data.total)}`}
        </span>
        <span className="flex items-center gap-2">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="rounded border-2 border-ink-faint px-2 py-1 disabled:opacity-40"
          >
            قبلی
          </button>
          <span>
            صفحهٔ {new Intl.NumberFormat('fa-IR').format(page + 1)} از{' '}
            {new Intl.NumberFormat('fa-IR').format(totalPages)}
          </span>
          <button
            type="button"
            disabled={(page + 1) * pageSize >= data.total}
            onClick={() => setPage((p) => p + 1)}
            className="rounded border-2 border-ink-faint px-2 py-1 disabled:opacity-40"
          >
            بعدی
          </button>
        </span>
      </div>
    </div>
  );
}
