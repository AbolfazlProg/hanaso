/**
 * HANASO — GET /api/admin/users (OWNER ADMIN PANEL 2026-12-27).
 * Searchable, paginated user list. Search matches username / email /
 * display name / user id (ilike); status filter: active | suspended | all.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { listUsers } from '@/modules/admin/services/users';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  const url = new URL(req.url);
  const q = url.searchParams.get('q') ?? undefined;
  const statusRaw = url.searchParams.get('status');
  const status = statusRaw === 'active' || statusRaw === 'suspended' ? statusRaw : 'all';
  const limit = Number(url.searchParams.get('limit') ?? 25);
  const offset = Number(url.searchParams.get('offset') ?? 0);

  return adminRead(req, () =>
    listUsers({
      q,
      status,
      limit: Number.isFinite(limit) ? limit : 25,
      offset: Number.isFinite(offset) ? offset : 0,
    }),
  );
}
