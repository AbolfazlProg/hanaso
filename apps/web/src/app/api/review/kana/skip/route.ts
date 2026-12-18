/**
 * HANASO — POST /api/review/kana/skip (KANA-REVIEW-V7, 2026-12-06).
 *
 * The hand's throw (owner report #2: «بتونی موس رو بگیری … و بری سؤال بعدی»)
 * and the explicit skip button advance the pinned session WITHOUT a rating —
 * a skip is not a grade; no FSRS state, no mastery change. This endpoint is
 * what keeps the CLIENT deck and the SERVER pointer 1:1 on every card exit
 * (the #231 bug class: a client-side-only skip diverges them, so the reveal
 * heartbeat names a card the server guard rejects).
 *
 * Contract:
 *  - private: valid `hanaso_lid` session cookie; guest → 401
 *  - body: { kanaId, dimension } — MUST equal the session's ACTIVE card
 *    (a stale tab skipping a later card advances nothing)
 *  - response data: { advanced: true|false, position, remaining }
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getKanaSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { isKanaSrsDimension } from '@/modules/kana-srs/scheduler';

export const dynamic = 'force-dynamic';

const skipInputSchema = z.object({
  kanaId: z.string().min(1).max(64),
  dimension: z
    .string()
    .refine(isKanaSrsDimension, 'dimension باید یکی از recognition/listening/writing/speaking باشد.'),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = skipInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('kana-skip', parsed.error.flatten());

  try {
    const store = getKanaSrsStore();
    const now = new Date();
    const session = await store.getSession(guard.userId);
    const active = session?.queue[session.position];
    // Only when the reported card IS the session's active card — a stale
    // tab's skip never advances a later card.
    if (!session || !active || active.kanaId !== parsed.data.kanaId || active.dimension !== parsed.data.dimension) {
      return jsonEnvelope(
        {
          ok: true,
          data: {
            advanced: false,
            position: session?.position ?? 0,
            remaining: session ? session.queue.length - session.position : 0,
          },
        },
        200,
      );
    }
    const advanced = await store.advanceSession(guard.userId, now);
    // queue exhausted → the next visit builds a fresh session
    if (advanced.position >= advanced.queue.length) await store.clearSession(guard.userId);
    return jsonEnvelope(
      {
        ok: true,
        data: {
          advanced: true,
          position: advanced.position,
          remaining: Math.max(advanced.queue.length - advanced.position, 0),
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/kana-review] skip failed', err);
    return jsonEnvelope(fail({ code: 'kana-review/skip_failed', message: 'ثبت رد کردن کارت ناموفق بود.' }), 500);
  }
}
