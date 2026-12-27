/**
 * HANASO — GET /api/admin/learning (OWNER ADMIN PANEL 2026-12-27).
 * Chapters inventory + per-station difficulty/drop-off + content gaps +
 * the chapter funnel — the whole «مدیریت آموزش» read model in one payload.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import {
  chapterFunnel,
  contentInventory,
  learningChapters,
  stationDifficulty,
} from '@/modules/admin/services/learning';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  return adminRead(req, async () => ({
    chapters: await learningChapters(),
    difficulty: await stationDifficulty(30),
    content: await contentInventory(),
    funnel: await chapterFunnel(),
  }));
}
