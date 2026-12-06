/**
 * HANASO — POST /api/review/kana/optimize (KANA-REVIEW-V9, 2026-12-06).
 *
 * The 20-day optimization gate (mission §2: «هر ۲۰ روز، آمادگی بهینه‌سازی
 * پارامترهای FSRS براساس تاریخچه شخصی کاربر بررسی شود. اگر داده کافی
 * وجود دارد، پارامترها به‌صورت معتبر بهینه شوند؛ در غیر این صورت تنظیمات
 * قبلی حفظ شوند»):
 *
 *  1. History sufficiency is computed from the learner's OWN revlogs
 *     (kana_srs_revlogs: total reviews + distinct review days).
 *  2. ≥ 400 reviews across ≥ 10 distinct days = sufficient. Otherwise the
 *     previous parameters are KEPT — the answer says so honestly, and the
 *     scheduling math never changes just because time passed.
 *  3. With sufficient data the 21 weights are fitted server-side. Until
 *     the py-fsrs optimizer lands on the VPS, this deployment reports
 *     `optimized: false, reason: 'optimizer_unavailable'` and keeps the
 *     previous parameters (an unverified fit would be worse than none).
 *
 * Also carries the desired-retention setting endpoint (mission §2:
 * «تنظیم Desired Retention») — PUT-style via POST for form simplicity.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getFsrsProfileStore, getKanaSrsStore } from '@/lib/poc/stores';
import { fail } from '@/modules/shared';
import { clampRetention } from '@/modules/kana-srs/engine';
import { FSRS_OPTIMIZER_MIN_DAYS, FSRS_OPTIMIZER_MIN_REVIEWS } from '@/modules/kana-srs/profile-store';

export const dynamic = 'force-dynamic';

const optimizeInputSchema = z.object({
  action: z.literal('check'),
});

const retentionInputSchema = z.object({
  action: z.literal('set-retention'),
  desiredRetention: z.number().min(0.8).max(0.98),
});

const inputSchema = z.union([optimizeInputSchema, retentionInputSchema]);

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = inputSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('kana-optimize', parsed.error.flatten());

  try {
    const profileStore = getFsrsProfileStore();
    const now = new Date();

    if (parsed.data.action === 'set-retention') {
      const profile = await profileStore.setDesiredRetention(guard.userId, parsed.data.desiredRetention, now);
      return jsonEnvelope(
        {
          ok: true,
          data: {
            action: 'set-retention',
            desiredRetention: profile.desiredRetention,
            // applied immediately — the engine reads the row per request
          },
        },
        200,
      );
    }

    // action === 'check' — the 20-day gate
    const stats = await profileStore.historyStats(guard.userId);
    const sufficient =
      stats.reviewCount >= FSRS_OPTIMIZER_MIN_REVIEWS && stats.dayCount >= FSRS_OPTIMIZER_MIN_DAYS;
    const current = await profileStore.get(guard.userId);

    if (!sufficient) {
      // The honest answer: not yet — the previous parameters are KEPT.
      return jsonEnvelope(
        {
          ok: true,
          data: {
            action: 'check',
            optimized: false,
            reason: 'insufficient_history',
            reviewCount: stats.reviewCount,
            dayCount: stats.dayCount,
            needed: { reviews: FSRS_OPTIMIZER_MIN_REVIEWS, days: FSRS_OPTIMIZER_MIN_DAYS },
            kept: current
              ? { desiredRetention: current.desiredRetention, optimizedAt: current.optimizedAt }
              : null,
          },
        },
        200,
      );
    }

    // Sufficient history — the weights fit runs HERE. Until the py-fsrs
    // optimizer service is wired on the VPS the honest state is "unavailable"
    // (never a fabricated fit). The previous parameters stay in force.
    void getKanaSrsStore();
    return jsonEnvelope(
      {
        ok: true,
        data: {
          action: 'check',
          optimized: false,
          reason: 'optimizer_unavailable',
          reviewCount: stats.reviewCount,
          dayCount: stats.dayCount,
          kept: current
            ? { desiredRetention: current.desiredRetention, optimizedAt: current.optimizedAt }
            : null,
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/kana-review] optimize failed', err);
    return jsonEnvelope(fail({ code: 'kana-review/optimize_failed', message: 'بررسی بهینه‌سازی ناموفق بود.' }), 500);
  }
}

/** GET: the profile read (settings surface) — desired retention + gate stats. */
export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;
  try {
    const profileStore = getFsrsProfileStore();
    const profile = await profileStore.get(guard.userId);
    const stats = await profileStore.historyStats(guard.userId);
    return jsonEnvelope(
      {
        ok: true,
        data: {
          desiredRetention: profile?.desiredRetention ?? clampRetention(0.9),
          w: profile?.w ?? null,
          optimizedAt: profile?.optimizedAt ?? null,
          reviewCount: stats.reviewCount,
          dayCount: stats.dayCount,
          needed: { reviews: FSRS_OPTIMIZER_MIN_REVIEWS, days: FSRS_OPTIMIZER_MIN_DAYS },
        },
      },
      200,
    );
  } catch (err) {
    console.error('[hanaso/kana-review] profile read failed', err);
    return jsonEnvelope(fail({ code: 'kana-review/profile_failed', message: 'خواندن تنظیمات ناموفق بود.' }), 500);
  }
}
