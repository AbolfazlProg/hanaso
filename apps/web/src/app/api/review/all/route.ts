/**
 * HANASO — POST /api/review/all (ROOT-FIX mission §۶, 2026-12-08).
 *
 * The Review-All pinned session control: advance / back / reveal / clear.
 * The MIXED session's pointer moves ONLY on an applied rating (the runner
 * posts `advance` right after a successful per-category submit — a failed or
 * duplicate submit never advances); `reveal` persists the flip across
 * refreshes; `clear` drops the session (the runner's exit path).
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getReviewAllSessionStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';

export const dynamic = 'force-dynamic';

const actionSchema = z.object({
  action: z.enum(['advance', 'back', 'reveal', 'clear']),
  revealed: z.boolean().optional(),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;
  const parsed = actionSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('review-all', parsed.error.flatten());

  const store = getReviewAllSessionStore();
  const now = new Date();
  try {
    switch (parsed.data.action) {
      case 'advance': {
        const session = await store.advanceSession(guard.userId, now);
        return jsonEnvelope({ ok: true, data: { session } }, 200);
      }
      case 'back': {
        const session = await store.backSession(guard.userId, now);
        return jsonEnvelope({ ok: true, data: { session } }, 200);
      }
      case 'reveal': {
        await store.markSessionRevealed(guard.userId, parsed.data.revealed ?? true, now);
        return jsonEnvelope({ ok: true, data: { revealed: parsed.data.revealed ?? true } }, 200);
      }
      case 'clear': {
        await store.clearSession(guard.userId);
        return jsonEnvelope({ ok: true, data: { cleared: true } }, 200);
      }
    }
  } catch (err) {
    console.error('[hanaso/review-all] session action failed', err);
    return jsonEnvelope(
      fail({ code: 'review-all/session_failed', message: 'به‌روزرسانی وضعیت مرور همه ناموفق بود — بعداً تلاش کنید.' }),
      500,
    );
  }
}
