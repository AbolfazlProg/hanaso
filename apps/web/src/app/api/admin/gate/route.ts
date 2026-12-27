/**
 * HANASO — POST/DELETE /api/admin/gate (OWNER ADMIN PANEL 2026-12-27).
 *
 * The step-up gate (mission §۳: «احراز هویت قوی و ترجیحاً MFA»):
 * the owner holds a VERIFIED ACCOUNT SESSION, then re-proves a private
 * credential (their password, or the recovery phrase) to open the panel.
 *
 *   POST   { method: 'password' | 'mnemonic', secret }
 *          → 200 + `hanaso_admin_gate` httpOnly cookie (2h, SameSite=Strict)
 *   DELETE → 200 + cookie cleared (lock)
 *
 * Hardening:
 *  - the whole feature 404s unless HANASO_ADMIN_KEY is set;
 *  - same-origin (CSRF) + a verified session + the OWNER allowlist are
 *    required BEFORE any credential is even looked at;
 *  - credential failures are rate-limited via the auth ledger (5 per 15 min
 *    per account) and AUDITED (gate.unlock_failed) — never a hint about
 *    which check failed;
 *  - the gate cookie is an HMAC over (sessionId, userId, issuedAt) keyed by
 *    HANASO_ADMIN_KEY — replaying it under another session is useless.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope } from '@/lib/api/guard';
import { sameOriginOk } from '@/lib/auth/api';
import { fail, ok } from '@/modules/shared';
import { verifyPassword } from '@/modules/auth/password';
import { verifyRecoveryPhrase } from '@/modules/auth/recover';
import { recordRateEvent, tooManyEvents } from '@/modules/auth/rate-limit';
import {
  ADMIN_GATE_COOKIE,
  ADMIN_GATE_TTL_MS,
  adminPanelEnabled,
  gateCookieAttrs,
  gateCookieValue,
  resolveAdminAccess,
} from '@/modules/admin/access';
import { auditContextFromRequest, recordAdminAudit } from '@/modules/admin/audit';

export const dynamic = 'force-dynamic';

const unlockSchema = z.object({
  method: z.enum(['password', 'mnemonic']),
  secret: z.string().min(1).max(2048),
});

/** The honest answers (never which check failed). */
const WRONG = 'تأیید دومرحله‌ای ناموفق بود — رمز یا عبارت بازیابی را دوباره وارد کنید.';
const RATE = 'تلاش‌های ناموفق زیاد بوده — ۱۵ دقیقه صبر کنید و دوباره امتحان کنید.';

export async function POST(req: Request): Promise<NextResponse> {
  if (!adminPanelEnabled()) return new NextResponse(null, { status: 404 });
  if (!sameOriginOk(req)) {
    return jsonEnvelope(fail({ code: 'admin/csrf', message: 'درخواست از مبدأ دیگری ارسال شده است.' }), 403);
  }

  // the session + owner allowlist — BEFORE any credential work
  const access = await resolveAdminAccess(req, { skipGate: true }).catch(() => null);
  if (!access || !access.ok) {
    // distinguish only the honest doors the owner already sees
    if (access && !access.ok && access.reason === 'no_session') {
      return jsonEnvelope(
        fail({ code: 'admin/no_session', message: 'برای ورود به پنل، ابتدا با حساب مالک وارد شوید.' }),
        401,
      );
    }
    return jsonEnvelope(fail({ code: 'admin/forbidden', message: 'این حساب به پنل مدیریت دسترسی ندارد.' }), 403);
  }
  const { userId, role } = access.ctx;

  // rate limit BEFORE the scrypt work (5 failed gate attempts / 15 min)
  const bucket = `admin:gate-fail:${userId}`;
  if (await tooManyEvents(bucket, 15 * 60 * 1000, 5)) {
    await recordAdminAudit({
      actorUserId: userId,
      actorRole: role,
      action: 'gate.unlock_failed',
      targetType: 'reason',
      targetId: 'rate_limited',
      details: null,
      request: auditContextFromRequest(req),
    }).catch(() => undefined);
    return jsonEnvelope(fail({ code: 'admin/gate_rate_limited', message: RATE }), 429);
  }

  let parsed: z.infer<typeof unlockSchema>;
  try {
    parsed = unlockSchema.parse(await req.json());
  } catch {
    return jsonEnvelope(fail({ code: 'admin/validation_failed', message: 'شکل درخواست معتبر نیست.' }), 400);
  }

  let verified = false;
  try {
    if (parsed.method === 'password') {
      verified = await verifyPassword(userId, parsed.secret);
    } else {
      const owner = await verifyRecoveryPhrase(parsed.secret);
      verified = owner?.userId === userId; // the phrase must be THIS account's
    }
  } catch {
    verified = false;
  }

  if (!verified) {
    await recordRateEvent(bucket);
    await recordAdminAudit({
      actorUserId: userId,
      actorRole: role,
      action: 'gate.unlock_failed',
      targetType: 'reason',
      targetId: parsed.method,
      details: null,
      request: auditContextFromRequest(req),
    }).catch(() => undefined);
    return jsonEnvelope(fail({ code: 'admin/gate_invalid', message: WRONG }), 403);
  }

  const issuedAtMs = Date.now();
  const key = process.env.HANASO_ADMIN_KEY!;
  const response = jsonEnvelope(ok({ gate: 'unlocked', expiresInMs: ADMIN_GATE_TTL_MS }), 200);
  response.cookies.set(
    ADMIN_GATE_COOKIE,
    gateCookieValue(key, access.ctx.sessionId, userId, issuedAtMs),
    gateCookieAttrs(new Date(issuedAtMs + ADMIN_GATE_TTL_MS)),
  );
  await recordAdminAudit({
    actorUserId: userId,
    actorRole: role,
    action: 'gate.unlock',
    details: { method: parsed.method },
    request: auditContextFromRequest(req),
  }).catch(() => undefined);
  return response;
}

/** Lock (leave the panel): clears the gate cookie + audits. */
export async function DELETE(req: Request): Promise<NextResponse> {
  if (!adminPanelEnabled()) return new NextResponse(null, { status: 404 });
  if (!sameOriginOk(req)) {
    return jsonEnvelope(fail({ code: 'admin/csrf', message: 'درخواست از مبدأ دیگری ارسال شده است.' }), 403);
  }
  const access = await resolveAdminAccess(req, { skipGate: true }).catch(() => null);
  if (access?.ok) {
    await recordAdminAudit({
      actorUserId: access.ctx.userId,
      actorRole: access.ctx.role,
      action: 'gate.lock',
      request: auditContextFromRequest(req),
    }).catch(() => undefined);
  }
  const response = jsonEnvelope(ok({ gate: 'locked' }), 200);
  response.cookies.set(ADMIN_GATE_COOKIE, '', { ...gateCookieAttrs(new Date(0)), maxAge: 0 });
  return response;
}
