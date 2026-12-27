/**
 * HANASO — GET /api/admin/notify-auth (OWNER ADMIN PANEL 2026-12-27).
 * Email/OAuth/OTP/push/security status center (names + counts only).
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { notifyAuthCenter } from '@/modules/admin/services/notify-auth';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  return adminRead(req, () => notifyAuthCenter());
}
