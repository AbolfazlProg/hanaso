/**
 * HANASO — /api/settings/prefs (HOME-DASHBOARD CP-1, 2026-12-20).
 *
 * The learner's dashboard preferences — today: the timezone behind the
 * streak/goal/forecast day law (the goal + reminder fields land with CP-2
 * through THIS same route). GET reads the honest current value; POST
 * validates (a REAL IANA zone — the day law must always render) and
 * upserts. A prefs outage degrades the dashboards to the product default
 * (Asia/Tehran) — it never blocks learning.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { getLearnerPrefsStore } from '@/lib/poc/stores';
import { LEARNER_TZ_CHOICES, isValidTimeZone } from '@/modules/dashboard/day-law';

export const dynamic = 'force-dynamic';

const patchSchema = z.object({
  timezone: z.string().min(1).max(64).optional(),
  /* CP-2 — the goal + reminder fields ride the same route. */
  dailyGoal: z.number().int().min(1).max(500).nullable().optional(),
  reminderEnabled: z.boolean().optional(),
  reminderHour: z.number().int().min(0).max(23).optional(),
  /* PHASE-3 CP-3 — appearance & accessibility. */
  theme: z.enum(['system', 'light', 'dark']).optional(),
  fontScale: z.enum(['sm', 'md', 'lg']).optional(),
  reducedMotion: z.enum(['system', 'reduce']).optional(),
  /* FINAL-UX CP-6 — offline review mode. */
  offlineMode: z.enum(['auto', 'manual', 'off']).optional(),
  /* OFFLINE-FIRST CP-2 — the SEPARATE manual-sync opt-in. */
  offlineManualSync: z.boolean().optional(),
});

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  try {
    const prefs = await getLearnerPrefsStore().get(guard.userId);
    return jsonEnvelope(
      {
        ok: true,
        data: {
          timezone: prefs.timezone,
          dailyGoal: prefs.dailyGoal,
          reminderEnabled: prefs.reminderEnabled,
          reminderHour: prefs.reminderHour,
          theme: prefs.theme,
          fontScale: prefs.fontScale,
          reducedMotion: prefs.reducedMotion,
          offlineMode: prefs.offlineMode,
          offlineManualSync: prefs.offlineManualSync,
          tzChoices: LEARNER_TZ_CHOICES,
        },
      },
      200,
    );
  } catch (err) {
    console.error('[dashboard/prefs] read failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'prefs/read_failed', message: 'خواندن تنظیمات ناموفق بود.' } } as never,
      500,
    );
  }
}

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = patchSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('settings-prefs', parsed.error.flatten());

  const {
    timezone,
    dailyGoal,
    reminderEnabled,
    reminderHour,
    theme,
    fontScale,
    reducedMotion,
    offlineMode,
    offlineManualSync,
  } = parsed.data;
  if (timezone !== undefined && !isValidTimeZone(timezone)) {
    return validationFailed('settings-prefs', { timezone: ['منطقهٔ زمانی معتبر نیست.'] });
  }

  try {
    const prefs = await getLearnerPrefsStore().save(
      guard.userId,
      {
        ...(timezone !== undefined ? { timezone } : {}),
        ...(dailyGoal !== undefined ? { dailyGoal } : {}),
        ...(reminderEnabled !== undefined ? { reminderEnabled } : {}),
        ...(reminderHour !== undefined ? { reminderHour } : {}),
        ...(theme !== undefined ? { theme } : {}),
        ...(fontScale !== undefined ? { fontScale } : {}),
        ...(reducedMotion !== undefined ? { reducedMotion } : {}),
        ...(offlineMode !== undefined ? { offlineMode } : {}),
        ...(offlineManualSync !== undefined ? { offlineManualSync } : {}),
      },
      new Date(),
    );
    return jsonEnvelope(
      {
        ok: true,
        data: {
          timezone: prefs.timezone,
          dailyGoal: prefs.dailyGoal,
          reminderEnabled: prefs.reminderEnabled,
          reminderHour: prefs.reminderHour,
          theme: prefs.theme,
          fontScale: prefs.fontScale,
          reducedMotion: prefs.reducedMotion,
          offlineMode: prefs.offlineMode,
          offlineManualSync: prefs.offlineManualSync,
        },
      },
      200,
    );
  } catch (err) {
    console.error('[dashboard/prefs] save failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'prefs/save_failed', message: 'ذخیرهٔ تنظیمات ناموفق بود.' } } as never,
      500,
    );
  }
}
