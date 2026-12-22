/**
 * HANASO — POST /api/support/report (PHASE-3 CP-5, 2026-12-22).
 *
 * The learner bug report:
 *  - private: the caller's own learner id (server-signed cookie — never a
 *    body-supplied id);
 *  - body: { page, description, tech? } — `tech` rides ONLY when the learner
 *    checked the consent box in the form; it is validated to the
 *    non-sensitive allow-list (app version, browser, viewport, theme — no
 *    personal data, no private content, no free-form extras);
 *  - the result (ok/failed) is shown honestly in the form.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getDbClient } from '@/db/client';
import { supportReports } from '../../../../../db/schema';
import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';

export const dynamic = 'force-dynamic';

const techSchema = z
  .object({
    version: z.string().max(40).optional(),
    env: z.string().max(20).optional(),
    browser: z.string().max(120).optional(),
    viewport: z.string().max(40).optional(),
    theme: z.string().max(20).optional(),
    fontScale: z.string().max(10).optional(),
    reducedMotion: z.string().max(20).optional(),
  })
  .strip();

const reportSchema = z.object({
  page: z.string().min(1).max(200),
  description: z.string().min(5).max(4000),
  tech: techSchema.optional(),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = reportSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('support-report', parsed.error.flatten());

  try {
    const { db } = getDbClient();
    await db.insert(supportReports).values({
      userId: guard.userId,
      page: parsed.data.page,
      description: parsed.data.description,
      tech: parsed.data.tech ?? null,
    });
    return jsonEnvelope({ ok: true, data: { received: true } }, 200);
  } catch (err) {
    console.error('[support/report] failed', err);
    return jsonEnvelope({ ok: false, error: { code: 'support/report_failed', message: 'ثبت گزارش ممکن نشد.' } }, 500);
  }
}
