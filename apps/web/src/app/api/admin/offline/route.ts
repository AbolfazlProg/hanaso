/**
 * HANASO — GET /api/admin/offline (OWNER ADMIN PANEL 2026-12-27).
 * Offline/sync center: the dedupe-ledger census + the honest
 * «no error ledger» markers for the surfaces with no stored evidence.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { offlineCensus } from '@/modules/admin/services/offline';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  return adminRead(req, async () => {
    const census = await offlineCensus();
    return {
      dedupe: census,
      // These surfaces have no stored evidence today — explicit, not faked:
      pendingOps: { hasData: false, note: 'صف عملیات Pending سمت سرور ثبت نمی‌شود — داده‌ای موجود نیست.' },
      downloadErrors: { hasData: false, note: 'خطای دانلود درس ثبت نمی‌شود — داده‌ای موجود نیست.' },
      syncConflicts: {
        hasData: false,
        note: 'رویدادهای آفلاین با کلید یکتا دقیقاً یک‌بار شمرده می‌شوند — تکرارها به‌صورت ذاتی حذف‌شان ثبت نمی‌شود.',
      },
    };
  });
}
