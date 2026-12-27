/**
 * HANASO — GET /api/admin/dashboard (OWNER ADMIN PANEL 2026-12-27).
 * The honest counts + 30d series behind the main dashboard.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { dashboardCounts, dashboardSeries } from '@/modules/admin/services/dashboard';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  return adminRead(req, async () => ({
    counts: await dashboardCounts(),
    series: await dashboardSeries(30),
  }));
}
