/**
 * HANASO — GET /api/admin/system (OWNER ADMIN PANEL 2026-12-27).
 * System health: web process, postgres probe, pg-boss queues/jobs, backup
 * status — all live probes, no caching.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { systemHealth } from '@/modules/admin/services/system';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  return adminRead(req, () => systemHealth());
}
