/**
 * HANASO — POST /api/review/vocab/kanji (WRITING-UX §7, 2026-12-09).
 *
 * The kanji-display choice for the recognition and speaking fronts (the
 * learner's own option): ON → those fronts show the personalized display
 * form (kanji ONLY where the station is really completed — the word-form
 * law); OFF → the word's safe kana form. DISPLAY-ONLY: no facet parks, no
 * schedule changes, no history writes — the same contract as the writing
 * and speaking toggles, minus the queue effect.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getVocabSrsStore } from '@/lib/poc/stores';

export const dynamic = 'force-dynamic';

const toggleSchema = z.object({ enabled: z.boolean() });

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = toggleSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('vocab-kanji-toggle', parsed.error.flatten());

  try {
    const store = getVocabSrsStore();
    await store.setKanjiDisplayEnabled(guard.userId, parsed.data.enabled, new Date());
    const enabled = await store.kanjiDisplayEnabled(guard.userId);
    return jsonEnvelope({ ok: true, data: { enabled } }, 200);
  } catch (err) {
    console.error('anaso/vocab-review] kanji-display toggle failed', err);
    return jsonEnvelope(
      {
        ok: false,
        error: { code: 'vocab-review/toggle_failed', message: 'تغییر تنظیم نمایش کانجی ناموفق بود.' },
      } as never,
      500,
    );
  }
}
