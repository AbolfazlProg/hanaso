/**
 * HANASO — POST /api/review/vocab/speaking (REVIEW-UNIFY 2026-12-08).
 *
 * The speaking-facet opt-in toggle — the writing toggle's exact contract:
 * toggling OFF parks the facet at queue build — never a grade, never a
 * schedule change; the stored WORD schedule and the mode's history stay untouched.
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
  if (!parsed.success) return validationFailed('vocab-speaking-toggle', parsed.error.flatten());

  try {
    const store = getVocabSrsStore();
    await store.setSpeakingEnabled(guard.userId, parsed.data.enabled, new Date());
    const enabled = await store.speakingEnabled(guard.userId);
    return jsonEnvelope({ ok: true, data: { enabled } }, 200);
  } catch (err) {
    console.error('[hanaso/vocab-review] speaking toggle failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'vocab-review/toggle_failed', message: 'تغییر تنظیم گفتاری ناموفق بود.' } } as never,
      500,
    );
  }
}
