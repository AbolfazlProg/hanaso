/**
 * HANASO — POST /api/review/kanji/skip (KANJI-ADAPTIVE-SRS 2026-12-19 §۶).
 *
 * SKIP IS FULLY NEUTRAL — it is not a grade:
 *  - no FSRS write (the kanji's single schedule never moves);
 *  - no facetStats write (the rotation/adaptive history never moves);
 *  - no coverage-count change (an effective review only ever happens on a
 *    real rating);
 *  - the card moves to the END of the SAME session's queue and reappears
 *    with the SAME facet (advanceSession + extendSession — the tail append).
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getKanjiSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { isKanjiSrsFacet } from '@/modules/kanji-srs/scheduler';

export const dynamic = 'force-dynamic';

const skipInputSchema = z.object({
  kanjiId: z.string().min(1).max(64),
  facet: z
    .string()
    .refine(isKanjiSrsFacet, 'facet باید یکی از meaning-recognition/vocabulary-reading/active-writing باشد.'),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = skipInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('kanji-skip', parsed.error.flatten());

  try {
    const store = getKanjiSrsStore();
    const now = new Date();
    const session = await store.getSession(guard.userId);
    if (!session) {
      return jsonEnvelope(
        fail({ code: 'kanji-review/no_session', message: 'نشست مروری برای این کاربر وجود ندارد.' }),
        409,
      );
    }
    const active = session.queue[session.position];
    if (!active || active.kanjiId !== parsed.data.kanjiId || active.facet !== parsed.data.facet) {
      return jsonEnvelope(
        fail({ code: 'kanji-review/stale_skip', message: 'کارت فعال نشست با درخواست رد کردن مطابقت ندارد.' }),
        409,
      );
    }
    // advance past the card (no grade)…
    let next = await store.advanceSession(guard.userId, now);
    // …then re-queue the SAME card at the session tail with the SAME facet
    next = (await store.extendSession(guard.userId, [{ kanjiId: parsed.data.kanjiId, facet: parsed.data.facet }])) ?? next;
    const remaining = Math.max(next.queue.length - next.position, 0);
    if (next.position >= next.queue.length) await store.clearSession(guard.userId);
    return jsonEnvelope({ ok: true, data: { advanced: true, position: next.position, remaining } }, 200);
  } catch (err) {
    console.error('anaso/kanji-review] skip failed', err);
    return jsonEnvelope(
      fail({ code: 'kanji-review/skip_failed', message: 'رد کردن کارت ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
