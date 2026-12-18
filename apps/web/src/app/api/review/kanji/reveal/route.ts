/**
 * HANASO — POST /api/review/kanji/reveal (KANJI-ADAPTIVE-SRS 2026-12-19).
 *
 * The vocab reveal route's contract: persist the current face (the refresh
 * rule — «state survives refresh»); no rating, no session movement, no facet
 * change. Flip NEVER advances the selection (§۶).
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getKanjiSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';

export const dynamic = 'force-dynamic';

const revealInputSchema = z.object({ revealed: z.boolean() });

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = revealInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('kanji-reveal', parsed.error.flatten());

  try {
    await getKanjiSrsStore().markSessionRevealed(guard.userId, parsed.data.revealed, new Date());
    return jsonEnvelope({ ok: true, data: { revealed: parsed.data.revealed } }, 200);
  } catch (err) {
    console.error('anaso/kanji-review] reveal failed', err);
    return jsonEnvelope(fail({ code: 'kanji-review/reveal_failed', message: 'ثبت وضعیت کارت ناموفق بود.' }), 500);
  }
}
