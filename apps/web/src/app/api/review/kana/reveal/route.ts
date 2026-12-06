/**
 * HANASO — POST /api/review/kana/reveal (KANA-REVIEW-V6 §7, 2026-12-06).
 *
 * The reveal heartbeat: the runner reports the CURRENT card's face so a
 * refresh lands on the SAME face (owner: «اگر پاسخ را نمایش داده، پس از
 * Refresh همان Back حفظ شود»). Idempotent by nature — it only sets a flag,
 * never consumes a card, never touches FSRS scheduling.
 *
 * Contract:
 *  - private: valid `hanaso_lid` session cookie; guest → 401
 *  - body: { kanaId, dimension, revealed } — a mismatch with the session's
 *    active card is ignored (the server never trusts a stale client)
 *  - response data: { ok: true }
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getKanaSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { isKanaSrsDimension } from '@/modules/kana-srs/scheduler';

export const dynamic = 'force-dynamic';

const revealInputSchema = z.object({
  kanaId: z.string().min(1).max(64),
  dimension: z
    .string()
    .refine(isKanaSrsDimension, 'dimension باید یکی از recognition/listening/writing/speaking باشد.'),
  revealed: z.boolean(),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = revealInputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('kana-reveal', parsed.error.flatten());

  try {
    const store = getKanaSrsStore();
    const now = new Date();
    // Only when the reported card IS the session's active card — a stale
    // tab's heartbeat never re-marks a later card.
    const session = await store.getSession(guard.userId);
    const active = session?.queue[session.position];
    if (session && active && active.kanaId === parsed.data.kanaId && active.dimension === parsed.data.dimension) {
      await store.markSessionRevealed(guard.userId, parsed.data.revealed, now);
    }
    return jsonEnvelope({ ok: true, data: { ok: true } }, 200);
  } catch (err) {
    console.error('[hanaso/kana-review] reveal heartbeat failed', err);
    return jsonEnvelope(fail({ code: 'kana-review/reveal_failed', message: 'ثبت وضعیت نمایش پاسخ ناموفق بود.' }), 500);
  }
}
