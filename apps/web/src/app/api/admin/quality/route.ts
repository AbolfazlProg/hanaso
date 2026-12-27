/**
 * HANASO — GET /api/admin/quality (OWNER ADMIN PANEL 2026-12-27).
 * Learning-quality analytics: per-deck recall shares (7/30d), difficult
 * items per deck, FSRS adoption.
 */
import type { NextResponse } from 'next/server';

import { adminRead } from '@/modules/admin/guard';
import { deckQuality, difficultItems, fsrsAdoption } from '@/modules/admin/services/quality';

export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<NextResponse> {
  return adminRead(req, async () => ({
    decks: await deckQuality(),
    difficult: {
      vocab: await difficultItems('vocab'),
      kana: await difficultItems('kana'),
      kanji: await difficultItems('kanji'),
      grammar: await difficultItems('grammar'),
      idiom: await difficultItems('idiom'),
    },
    fsrs: await fsrsAdoption(),
  }));
}
