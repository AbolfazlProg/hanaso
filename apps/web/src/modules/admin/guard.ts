/**
 * HANASO — OWNER ADMIN PANEL route guard (2026-12-27).
 *
 * ONE door for every /api/admin/* handler:
 *
 *   requireOwner(req, { gate, confirm, mutating })
 *
 * The chain (all BACKEND — mission §۳ «بررسی دسترسی حتماً در Backend»):
 *   1. master switch off          → 404 (the feature does not exist);
 *   2. no verified session        → 401 admin/no_session;
 *   3. session, no admin role     → 403 admin/forbidden (+ audited);
 *   4. owner, no valid gate       → 403 admin/gate_required;
 *   5. sensitive + stale gate     → 403 admin/gate_stale (re-verify);
 *   6. sensitive + wrong word    → 403 admin/confirm_required (+ audited);
 *   7. mutating + cross-origin    → 403 admin/csrf (sameOrigin law);
 *   8. otherwise                  → { ok: true, ctx }.
 *
 * Every denied branch (3..6) is AUDITED (gate.denied) — the security
 * surface the owner watches in the audit section.
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope } from '@/lib/api/guard';
import { sameOriginOk } from '@/lib/auth/api';
import { fail, ok } from '@/modules/shared';
import { recordAdminAudit } from './audit';
import {
  confirmHeader,
  confirmWordOk,
  confirmationWordFor,
  resolveAdminAccess,
  type AdminContext,
  type SensitiveAction,
} from './access';

/**
 * The standard admin READ route: guard → service → envelope. One honest
 * failure envelope; requestId-stamped; no-store.
 */
export async function adminRead<T>(req: Request, fn: () => Promise<T>): Promise<NextResponse> {
  const guard = await requireOwner(req);
  if (!guard.ok) return guard.response;
  try {
    return jsonEnvelope(ok(await fn()), 200);
  } catch {
    return jsonEnvelope(fail({ code: 'admin/read_failed', message: 'خواندن داده‌ها ناموفق بود.' }), 500);
  }
}

export type OwnerGuard = { ok: true; ctx: AdminContext } | { ok: false; response: NextResponse };

export interface RequireOwnerOptions {
  /**
   * Require the step-up gate. Default true. `false` exists ONLY for the
   * gate routes themselves (unlock/lock need the session, not a gate yet).
   */
  gate?: boolean;
  /** Sensitive action: fresh gate (≤30 min) + typed confirmation word. */
  confirm?: SensitiveAction;
  /** Mutating request: enforce same-origin (CSRF). Default = non-GET. */
  mutating?: boolean;
}

/** The ONE access guard for admin API routes. */
export async function requireOwner(req: Request, options: RequireOwnerOptions = {}): Promise<OwnerGuard> {
  const needsGate = options.gate ?? true;
  const mutating = options.mutating ?? req.method !== 'GET';

  if (mutating && !sameOriginOk(req)) {
    return {
      ok: false,
      response: jsonEnvelope(fail({ code: 'admin/csrf', message: 'درخواست از مبدأ دیگری ارسال شده است.' }), 403),
    };
  }

  let access: Awaited<ReturnType<typeof resolveAdminAccess>>;
  try {
    access = await resolveAdminAccess(req, {
      sensitive: Boolean(options.confirm) && needsGate,
      skipGate: !needsGate,
    });
  } catch {
    return {
      ok: false,
      response: jsonEnvelope(fail({ code: 'admin/error', message: 'خطای بررسی دسترسی.' }), 500),
    };
  }

  if (!access.ok) {
    return { ok: false, response: denialResponse(access.reason, req) };
  }

  if (options.confirm && !confirmWordOk(options.confirm, confirmHeader(req))) {
    await auditDenial(req, 'confirm_required');
    return {
      ok: false,
      response: jsonEnvelope(
        fail({
          code: 'admin/confirm_required',
          message: `برای این عملیات، کلمهٔ تأیید «${confirmationWordFor(options.confirm)}» را در فیلد تأیید وارد کنید.`,
        }),
        403,
      ),
    };
  }

  return { ok: true, ctx: access.ctx };
}

/** Denied-branch audit is best-effort: a broken ledger must not open a hole. */
async function auditDenial(req: Request, reason: string): Promise<void> {
  try {
    await recordAdminAudit({
      actorUserId: '00000000-0000-0000-0000-000000000000',
      actorRole: 'owner',
      action: 'gate.denied',
      targetType: 'reason',
      targetId: reason,
      details: { path: safePath(req) },
    });
  } catch {
    /* never block the denial itself on the ledger */
  }
}

function safePath(req: Request): string | null {
  try {
    return new URL(req.url).pathname;
  } catch {
    return null;
  }
}

/** Map a denial reason to its honest response (never leaking which check). */
function denialResponse(
  reason: 'disabled' | 'no_session' | 'not_admin' | 'gate_required' | 'gate_stale',
  req: Request,
): NextResponse {
  switch (reason) {
    case 'disabled':
      // The feature is switched off: indistinguishable from non-existence.
      return new NextResponse(null, { status: 404 });
    case 'no_session':
      return jsonEnvelope(
        fail({ code: 'admin/no_session', message: 'برای ورود به پنل، ابتدا با حساب مالک وارد شوید.' }),
        401,
      );
    case 'not_admin':
      void auditDenial(req, 'forbidden');
      return jsonEnvelope(fail({ code: 'admin/forbidden', message: 'این حساب به پنل مدیریت دسترسی ندارد.' }), 403);
    case 'gate_required':
      return jsonEnvelope(
        fail({
          code: 'admin/gate_required',
          message: 'برای استفاده از پنل، تأیید دومرحله‌ای را در دروازهٔ پنل انجام دهید.',
        }),
        403,
      );
    case 'gate_stale':
      return jsonEnvelope(
        fail({
          code: 'admin/gate_stale',
          message: 'برای عملیات حساس، تأیید اخیر لازم است — دوباره از دروازهٔ پنل وارد شوید.',
        }),
        403,
      );
  }
}
