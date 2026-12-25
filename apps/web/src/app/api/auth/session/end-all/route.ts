/**
 * HANASO — POST /api/auth/session/end-all (M1 · AUTH-ACCOUNTS — mission §۴;
 * POST-RELEASE CP18 — the owner's exact semantics).
 *
 * «خروج از تمام دستگاه‌های دیگر»: revoke every OTHER live session of the
 * account — the CURRENT device stays signed in (its cookie stays live, its
 * row untouched). Every stolen/other token dies with the same call; the
 * devices list afterwards shows exactly the current device.
 */
import { NextResponse } from 'next/server';
import { authNoStore, sameOriginOk } from '@/lib/auth/api';
import { resolveAccountFromRequest } from '@/lib/auth/server';
import { revokeOtherSessions } from '@/modules/auth/session';
import { fail, ok } from '@/modules/shared';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  if (!sameOriginOk(req)) {
    return authNoStore(
      NextResponse.json(fail({ code: 'auth/csrf', message: 'درخواست از مبدا غیرمجاز رد شد.' }), { status: 403 }),
    );
  }
  const account = await resolveAccountFromRequest(req);
  if (!account) {
    return authNoStore(NextResponse.json(ok({ ended: false })));
  }
  /* CP18 — the current session SURVIVES: only the OTHER devices die. The
   * cookie is never cleared here (this browser stays signed in); the UI's
   * «خروج» (single logout) still ends THIS session the classic way. */
  await revokeOtherSessions(account.userId, account.sessionId);
  const response = NextResponse.json(ok({ ended: true, all: true }));
  console.info(`[auth] logout-other-devices user=${account.userId}`);
  return authNoStore(response);
}
