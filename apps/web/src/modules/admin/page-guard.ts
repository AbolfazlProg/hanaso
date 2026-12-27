/**
 * HANASO — OWNER ADMIN PANEL page guard (RSC seam, 2026-12-27).
 *
 * The /admin PAGES' access door — the mission law «بررسی دسترسی حتماً در
 * Backend انجام شود» applies to RENDERING too, not just APIs:
 *   disabled / not owner → notFound() (existence never disclosed);
 *   no session           → redirect to /auth/login?next=<path>;
 *   owner without gate    → redirect to /admin/gate;
 *   ok                   → the AdminContext for the page.
 */
import { notFound, redirect } from 'next/navigation';

import { resolveAdminAccessRsc, type AdminContext } from './access';

export async function requireOwnerPage(options: { skipGate?: boolean } = {}): Promise<AdminContext> {
  const access = await resolveAdminAccessRsc(options);
  if (access.ok) return access.ctx;
  switch (access.reason) {
    case 'disabled':
    case 'not_admin':
      notFound();
      break; // unreachable — notFound throws
    case 'no_session':
      redirect('/auth/login?next=/admin');
      break;
    case 'gate_required':
      redirect('/admin/gate');
      break;
  }
  throw new Error('unreachable');
}
