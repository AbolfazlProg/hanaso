/**
 * HANASO — GET /api/admin/fsrs (OWNER ADMIN PANEL 2026-12-27).
 * The FSRS/review center: card census by deck/state, review volume (14d),
 * and the honest «no stored error evidence» markers.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { cardCensus, reviewVolume } from '@/modules/admin/services/fsrs';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  return adminRead(req, async () => {
    const census = await cardCensus();
    return {
      census,
      volume14d: await reviewVolume(14),
      // No scheduler-error/sync-error ledger exists today — the panel says so
      // explicitly instead of rendering a fabricated zero.
      errorTracking: {
        schedulerErrors: { hasData: false, note: 'راه‌حل ثبت خطای Scheduler وجود ندارد — داده‌ای موجود نیست.' },
        syncErrors: { hasData: false, note: 'راه‌حل ثبت خطای Sync وجود ندارد — داده‌ای موجود نیست.' },
      },
    };
  });
}
