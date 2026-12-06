/**
 * HANASO — POST /api/review/kana/back (KANA-REVIEW-V8, 2026-12-06).
 *
 * The owner's LEFT pull (report #3: «اگر به سمت چپ بگیری بکشی کارت رو، کارت
 * قبلی برگرده»): dragging the card LEFT rewinds to the PREVIOUS question.
 * No rating is involved either way — rewinding re-serves a card that was
 * skipped without an answer (its answer was seen, so it lands on its FRONT).
 *
 * Contract (mirrors /skip):
 *  - private: valid `hanaso_lid` session cookie; guest → 401
 *  - body: { kanaId, dimension } — MUST equal the session's CURRENT active
 *    card (a stale tab rewinds nothing)
 *  - response data: { rewound: true|false, position }
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getKanaSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { isKanaSrsDimension } from '@/modules/kana-srs/scheduler';

export const dynamic = 'force-dynamic';

const backInputSchema = z.object({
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

  const parsed = backInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('kana-back', parsed.error.flatten());

  try {
    const store = getKanaSrsStore();
    const now = new Date();
    const session = await store.getSession(guard.userId);
    const active = session?.queue[session.position];
    if (!session || !active || active.kanaId !== parsed.data.kanaId || active.dimension !== parsed.data.dimension) {
      return jsonEnvelope({ ok: true, data: { rewound: false, position: session?.position ?? 0 } }, 200);
    }
    if (session.position === 0) {
      // the very first card — nothing to rewind (the client also guards this)
      return jsonEnvelope({ ok: true, data: { rewound: false, position: 0 } }, 200);
    }
    const rewound = await store.backSession(guard.userId, now);
    return jsonEnvelope({ ok: true, data: { rewound: true, position: rewound!.position } }, 200);
  } catch (err) {
    console.error('[hanaso/kana-review] back failed', err);
    return jsonEnvelope(fail({ code: 'kana-review/back_failed', message: 'بازگشت به کارت قبلی ناموفق بود.' }), 500);
  }
}
