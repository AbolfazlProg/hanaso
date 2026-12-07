/**
 * HANASO — POST /api/review/vocab/skip (VOCAB-SRS 2026-12-07).
 *
 * The kana skip route's contract: advance the pinned session WITHOUT a
 * rating — a skip is not a grade (mission §7: «Skip کردن Facet اختیاری را
 * به‌عنوان پاسخ غلط ثبت نکن»). The writing facet's skip is exactly this
 * path: no FSRS write, no penalty.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getVocabSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { isVocabSrsFacet } from '@/modules/vocab-srs/scheduler';

export const dynamic = 'force-dynamic';

const skipInputSchema = z.object({
  wordId: z.string().min(1).max(64),
  facet: z.string().refine(isVocabSrsFacet, 'facet باید یکی از recognition/listening/active-recall/contextual/writing باشد.'),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = skipInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('vocab-skip', parsed.error.flatten());

  try {
    const store = getVocabSrsStore();
    const now = new Date();
    const session = await store.getSession(guard.userId);
    if (!session) {
      return jsonEnvelope(
        fail({ code: 'vocab-review/no_session', message: 'نشست مروری برای این کاربر وجود ندارد.' }),
        409,
      );
    }
    const active = session.queue[session.position];
    if (!active || active.wordId !== parsed.data.wordId || active.facet !== parsed.data.facet) {
      return jsonEnvelope(
        fail({ code: 'vocab-review/stale_skip', message: 'کارت فعال نشست با درخواست رد کردن مطابقت ندارد.' }),
        409,
      );
    }
    const next = await store.advanceSession(guard.userId, now);
    const remaining = Math.max(next.queue.length - next.position, 0);
    if (next.position >= next.queue.length) await store.clearSession(guard.userId);
    return jsonEnvelope(
      { ok: true, data: { advanced: true, position: next.position, remaining } },
      200,
    );
  } catch (err) {
    console.error('[hanaso/vocab-review] skip failed', err);
    return jsonEnvelope(
      fail({ code: 'vocab-review/skip_failed', message: 'رد کردن کارت ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
