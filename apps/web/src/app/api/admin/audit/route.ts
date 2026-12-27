/**
 * HANASO — GET /api/admin/audit (OWNER ADMIN PANEL 2026-12-27).
 * The audit ledger read: filter by action prefix / actor; paginated.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { listAdminAudit } from '@/modules/admin/audit';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  const url = new URL(req.url);
  const actionPrefix = url.searchParams.get('action') ?? undefined;
  const actor = url.searchParams.get('actor') ?? undefined;
  const limit = Number(url.searchParams.get('limit') ?? 50);
  const offset = Number(url.searchParams.get('offset') ?? 0);
  const sinceRaw = url.searchParams.get('since');
  const since = sinceRaw ? new Date(sinceRaw) : undefined;

  return adminRead(req, () =>
    listAdminAudit({
      actionPrefix: actionPrefix && actionPrefix.length > 0 ? actionPrefix : undefined,
      actorUserId: actor && actor.length > 0 ? actor : undefined,
      since: since && !Number.isNaN(since.getTime()) ? since : undefined,
      limit: Number.isFinite(limit) ? limit : 50,
      offset: Number.isFinite(offset) ? offset : 0,
    }),
  );
}
