/**
 * HANASO — /admin/gate (OWNER ADMIN PANEL 2026-12-27).
 *
 * The step-up verification door: the owner is already signed in with the
 * OWNER account (checked server-side — anyone else 404s here); this page
 * collects the second factor (password or recovery phrase) and posts it to
 * /api/admin/gate. On success the short-lived gate cookie is set and the
 * owner lands in the panel.
 */
import { notFound, redirect } from 'next/navigation';

import { AuthShell } from '@/components/auth/auth-shell';
import { fa } from '@/messages/fa';
import { resolveAdminAccessRsc } from '@/modules/admin/access';
import { GateForm } from './gate-form';

export const dynamic = 'force-dynamic';

export default async function AdminGatePage() {
  const access = await resolveAdminAccessRsc({ skipGate: true });
  if (!access.ok) {
    if (access.reason === 'no_session') redirect('/auth/login?next=/admin');
    notFound(); // disabled / not owner — the panel does not exist for them
  }
  // already unlocked? straight in.
  const gated = await resolveAdminAccessRsc();
  if (gated.ok) redirect('/admin');

  return (
    <AuthShell title={fa.admin.gateTitle} lead={fa.admin.gateLead}>
      <GateForm />
    </AuthShell>
  );
}
