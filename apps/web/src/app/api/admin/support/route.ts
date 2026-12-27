/**
 * HANASO — GET /api/admin/support (OWNER ADMIN PANEL 2026-12-27).
 * The reports inbox (status filter, pagination). Resolution lives at
 * POST /api/admin/support/[id] — a distinct sensitive route.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { listSupportReports } from '@/modules/admin/services/support';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  const url = new URL(req.url);
  const statusRaw = url.searchParams.get('status');
  const status = statusRaw === 'open' || statusRaw === 'resolved' ? statusRaw : 'all';
  const limit = Number(url.searchParams.get('limit') ?? 25);
  const offset = Number(url.searchParams.get('offset') ?? 0);
  return adminRead(req, () =>
    listSupportReports({
      status,
      limit: Number.isFinite(limit) ? limit : 25,
      offset: Number.isFinite(offset) ? offset : 0,
    }),
  );
}
