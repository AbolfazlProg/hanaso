/**
 * HANASO — /admin route group layout (OWNER ADMIN PANEL 2026-12-27).
 *
 * The panel shell renders ONLY behind the full backend chain (master switch
 * + account session + owner allowlist + step-up gate) — enforced HERE, at
 * the layout, before any section page runs. The gate page itself lives
 * OUTSIDE this group (no shell before verification).
 */
import type { ReactNode } from 'react';

import { requireOwnerPage } from '@/modules/admin/page-guard';
import { AdminShell } from '@/modules/admin/ui/admin-shell';

export const dynamic = 'force-dynamic';

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  await requireOwnerPage(); // disabled→404 · no session→login · no gate→/admin/gate
  return <AdminShell>{children}</AdminShell>;
}
