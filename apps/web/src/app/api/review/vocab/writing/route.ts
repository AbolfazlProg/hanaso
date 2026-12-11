/**
 * HANASO — POST /api/review/vocab/writing (VOCAB-SRS 2026-12-07).
 *
 * The writing-facet opt-in toggle (mission §2: «کاربر بتواند این Facet را
 * فعال یا غیرفعال کند… Skip کردن آن نباید به‌عنوان Again یا شکست ثبت شود»).
 * Toggling OFF parks the facet at queue build — never a grade, never a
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
  if (!parsed.success) return validationFailed('vocab-writing-toggle', parsed.error.flatten());

  try {
    const store = getVocabSrsStore();
    await store.setWritingEnabled(guard.userId, parsed.data.enabled, new Date());
    const enabled = await store.writingEnabled(guard.userId);
    return jsonEnvelope({ ok: true, data: { enabled } }, 200);
  } catch (err) {
    console.error('[hanaso/vocab-review] writing toggle failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'vocab-review/toggle_failed', message: 'تغییر تنظیم نوشتن ناموفق بود.' } } as never,
      500,
    );
  }
}
