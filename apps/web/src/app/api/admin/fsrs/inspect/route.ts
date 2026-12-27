/**
 * HANASO — GET /api/admin/fsrs/inspect (OWNER ADMIN PANEL 2026-12-27).
 * The READ-ONLY card inspector: ?user=<uuid>&deck=<deck>&item=<itemId> —
 * the card, its revlog timeline and the profile that shaped it. No mutation
 * path exists here (mission: «بدون تغییر دستی و خطرناک Scheduler»).
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { inspectCard } from '@/modules/admin/services/fsrs';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  const url = new URL(req.url);
  const user = url.searchParams.get('user') ?? '';
  const deck = url.searchParams.get('deck') ?? '';
  const item = url.searchParams.get('item') ?? '';

  return adminRead(req, async () => {
    const inspection = await inspectCard(user, deck, item);
    if (!inspection) {
      throw new Error('not_found');
    }
    return inspection;
  });
}
