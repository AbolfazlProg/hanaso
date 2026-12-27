/**
 * HANASO — /admin/users/[id] (OWNER ADMIN PANEL 2026-12-27).
 * The one-account profile: identity + sessions + progress + reviews +
 * recent events + the suspension box (reason + typed confirmation).
 * Secrets (hashes/tokens/OTP codes) are structurally absent — the read
 * model never selects them.
 */
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';

import { fa } from '@/messages/fa';
import { getUserDetail } from '@/modules/admin/services/users';
import { AdminPageHeader, AdminSection, Badge, EmptyState, faDate } from '@/modules/admin/ui/primitives';
import { SuspendBox } from './suspend-box';

export const dynamic = 'force-dynamic';

const METHOD_LABELS: Record<string, string> = {
  password: 'رمز عبور',
  google: 'گوگل',
  email: 'ایمیل (OTP)',
  mnemonic: 'عبارت بازیابی',
  sms: 'پیامک',
};

function faNum(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export default async function AdminUserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getUserDetail(id).catch(() => null);
  if (!user) notFound();

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title={user.username ?? user.displayName ?? 'کاربر'}
        lead={user.email ?? undefined}
        actions={
          <Link href="/admin/users" className="flex items-center gap-1 text-caption font-bold text-ai hover:underline">
            <ChevronRight aria-hidden className="size-3.5" />
            {fa.admin.back}
          </Link>
        }
      />

      {/* identity card */}
      <AdminSection title="حساب">
        <div className="grid gap-3 text-small sm:grid-cols-2 lg:grid-cols-4">
          <p>
            <span className="text-ink-soft">شناسه: </span>
            <span dir="ltr" className="break-all">
              {user.id}
            </span>
          </p>
          <p>
            <span className="text-ink-soft">{fa.admin.registeredAt}: </span>
            {faDate(user.createdAt)}
          </p>
          <p>
            <span className="text-ink-soft">{fa.admin.lastActivity}: </span>
            {faDate(user.lastActivityAt)}
          </p>
          <p className="flex items-center gap-2">
            {user.suspendedAt ? (
              <Badge tone="error">{fa.admin.suspendedUser}</Badge>
            ) : (
              <Badge tone="success">{fa.admin.activeUser}</Badge>
            )}
          </p>
        </div>
      </AdminSection>

      <SuspendBox
        userId={user.id}
        suspended={user.suspendedAt !== null}
        currentReason={user.suspensionReason}
        suspendedAt={user.suspendedAt}
      />

      {/* login methods */}
      <AdminSection title={fa.admin.loginMethods}>
        {user.identities.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="flex flex-col gap-2 text-small">
            {user.identities.map((identity, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2 rounded-md border-2 border-ink-faint px-3 py-2">
                <span className="font-bold">{METHOD_LABELS[identity.provider] ?? identity.provider}</span>
                {identity.verifiedAt ? (
                  <Badge tone="success">{fa.admin.verified}</Badge>
                ) : (
                  <Badge>{fa.admin.unverified}</Badge>
                )}
                {identity.disabled && <Badge tone="warning">غیرفعال‌شده</Badge>}
                <span className="ms-auto text-caption text-ink-soft">آخرین استفاده: {faDate(identity.lastUsedAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </AdminSection>

      {/* sessions */}
      <AdminSection title={fa.admin.sessions}>
        {user.sessions.length === 0 ? (
          <EmptyState note={fa.admin.noSessions} />
        ) : (
          <ul className="flex flex-col gap-2 text-small">
            {user.sessions.map((session, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2 rounded-md border-2 border-ink-faint px-3 py-2">
                <span className="font-bold">{session.deviceLabel ?? 'دستگاه ناشناخته'}</span>
                <span dir="ltr" className="text-caption text-ink-soft">
                  {session.ipPrefix ?? '—'}
                </span>
                <span className="ms-auto text-caption text-ink-soft">
                  {faDate(session.lastSeenAt)} · انقضا: {faDate(session.expiresAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </AdminSection>

      {/* progress + reviews */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AdminSection title={fa.admin.progressSummary}>
          <div className="flex flex-col gap-2 text-small">
            <p className="flex justify-between">
              <span className="text-ink-soft">ایستگاه‌ها:</span>
              <span>
                {Object.entries(user.progress.stations)
                  .map(([k, v]) => `${k}: ${faNum(v)}`)
                  .join(' · ') || '—'}
              </span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink-soft">فصل‌ها:</span>
              <span>
                {Object.entries(user.progress.chapters)
                  .map(([k, v]) => `${k}: ${faNum(v)}`)
                  .join(' · ') || '—'}
              </span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink-soft">جلسه‌های تمرین تکمیل‌شده:</span>
              <span>{faNum(user.progress.practiceSessions)}</span>
            </p>
          </div>
        </AdminSection>
        <AdminSection title={fa.admin.reviewHistory}>
          <div className="flex flex-col gap-2 text-small">
            <p className="flex justify-between">
              <span className="text-ink-soft">واژگان:</span>
              <span>{faNum(user.reviews.vocab)}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink-soft">کانا:</span>
              <span>{faNum(user.reviews.kana)}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink-soft">کانجی:</span>
              <span>{faNum(user.reviews.kanji)}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink-soft">گرامر:</span>
              <span>{faNum(user.reviews.grammar)}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink-soft">اصطلاح:</span>
              <span>{faNum(user.reviews.idiom)}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink-soft">آخرین مرور:</span>
              <span>{faDate(user.reviews.lastReviewAt)}</span>
            </p>
          </div>
        </AdminSection>
      </div>

      {/* recent events */}
      <AdminSection title={fa.admin.recentEvents}>
        {user.recentEvents.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="flex flex-col gap-1.5 text-caption">
            {user.recentEvents.map((event, i) => (
              <li key={i} className="flex justify-between gap-3 rounded bg-surface-warm/60 px-3 py-1.5">
                <span dir="ltr" className="font-bold">
                  {event.name}
                </span>
                <span className="text-ink-soft">{faDate(event.occurredAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </AdminSection>
    </div>
  );
}
