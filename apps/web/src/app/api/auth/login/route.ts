/**
 * HANASO — POST /api/auth/login (M2 · AUTH-PASSWORD — THE primary login).
 *
 * One identifier field (username OR verified email) + the password.
 * Brute-force hardening (mission §۴ carried over):
 *  - 5 failed attempts per identifier / 15 min → 15-minute lockout;
 *  - 40 attempts/hour per IP prefix;
 *  - ONE generic error for unknown identifier / no password / wrong password
 *    (which check failed is never leaked).
 *  - a passwordless account (google-created / legacy phrase) gets an honest
 *    redirect hint instead of a dead-end — that account EXISTS, the user
 *    just needs the right door (google button / recovery page).
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { authNoStore, clientContext, establishSession, sameOriginOk } from '@/lib/auth/api';
import { findLoginCandidate, loginWithPassword, parseLoginIdentifier } from '@/modules/auth/login';
import { hashSecret, verifySecret } from '@/modules/auth/credentials';
import { touchPasswordUsage } from '@/modules/auth/password';
import { RATE_BUCKETS, recordRateEvent, tooManyEvents } from '@/modules/auth/rate-limit';
import { fail, ok } from '@/modules/shared';
import { fa } from '@/messages/fa';

export const dynamic = 'force-dynamic';

const loginSchema = z.object({
  identifier: z.string().min(1).max(254),
  password: z.string().min(1).max(200),
});

const GENERIC_INVALID = 'نام کاربری/ایمیل یا رمز عبور درست نیست.';

/* account-security-push-email CP7 — TIMING EQUALIZATION (the enumeration
 * side channel): an UNKNOWN identifier used to reject in ~1ms (no scrypt),
 * while a WRONG password cost ~40ms (scrypt) — a remote attacker could
 * distinguish "identifier exists" from "doesn't" by response time alone.
 * The unknown-identifier path now burns the SAME scrypt work against a
 * fixed dummy hash before answering the identical generic 401: the two
 * paths are computationally indistinguishable. The dummy is derived at
 * module load from a fixed constant (never a user value). */
const DUMMY_PASSWORD_HASH = hashSecret('hanaso:timing-equalizer:v1');
function burnDummyPasswordWork(password: string): boolean {
  return verifySecret(password, DUMMY_PASSWORD_HASH);
}

export async function POST(req: Request) {
  if (!sameOriginOk(req)) {
    return authNoStore(
      NextResponse.json(fail({ code: 'auth/csrf', message: 'درخواست از مبدا غیرمجاز رد شد.' }), { status: 403 }),
    );
  }
  const { ipPrefix } = clientContext(req);
  const ipBucket = `${RATE_BUCKETS.loginIp}:${ipPrefix ?? 'unknown'}`;
  if (await tooManyEvents(ipBucket, 60 * 60 * 1000, 40)) {
    return authNoStore(
      NextResponse.json(
        fail({ code: 'auth/rate_limited', message: 'تلاش‌های ورود بیش از حد مجاز است — یک ساعت دیگر تلاش کن.' }),
        { status: 429 },
      ),
    );
  }
  await recordRateEvent(ipBucket);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return authNoStore(
      NextResponse.json(fail({ code: 'auth/invalid_json', message: 'body must be JSON' }), { status: 400 }),
    );
  }
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return authNoStore(
      NextResponse.json(fail({ code: 'auth/validation_failed', message: GENERIC_INVALID }), { status: 400 }),
    );
  }
  const identifier = parseLoginIdentifier(parsed.data.identifier);
  if (!identifier) {
    return authNoStore(
      NextResponse.json(fail({ code: 'auth/invalid_identifier', message: GENERIC_INVALID }), { status: 400 }),
    );
  }

  const failBucket = `${RATE_BUCKETS.passwordLoginFail}:${identifier.value}`;
  if (await tooManyEvents(failBucket, 15 * 60 * 1000, 5)) {
    return authNoStore(
      NextResponse.json(
        fail({
          code: 'auth/locked',
          message: 'به‌دلیل تلاش‌های ناموفق، این مسیر ورود موقتاً قفل شده — ۱۵ دقیقه بعد دوباره تلاش کن.',
        }),
        { status: 429 },
      ),
    );
  }

  const candidate = await findLoginCandidate(identifier);
  if (!candidate) {
    /* CP7 — burn the SAME scrypt work the wrong-password path burns, then
     * answer the identical generic 401 (timing-indistinguishable). */
    burnDummyPasswordWork(parsed.data.password);
    await recordRateEvent(failBucket);
    return authNoStore(
      NextResponse.json(fail({ code: 'auth/invalid_credentials', message: GENERIC_INVALID }), { status: 401 }),
    );
  }
  const outcome = await loginWithPassword(candidate, parsed.data.password);
  if (outcome.kind === 'passwordless') {
    // honest door-sign, not an enumeration leak: this account cannot have a
    // password at all (google/phrase born) — the generic error would be a
    // dead-end for a real user who forgot WHICH door they used.
    return authNoStore(
      NextResponse.json(
        fail({
          code: 'auth/password_not_set',
          message:
            'برای این حساب هنوز رمز عبوری ثبت نشده — اگر حساب‌ات را با گوگل ساختی با دکمهٔ «ورود با گوگل» وارد شو، وگرنه از «بازیابی رمز عبور» ادامه بده.',
        }),
        { status: 409 },
      ),
    );
  }
  if (outcome.kind === 'invalid') {
    await recordRateEvent(failBucket);
    return authNoStore(
      NextResponse.json(fail({ code: 'auth/invalid_credentials', message: GENERIC_INVALID }), { status: 401 }),
    );
  }

  await touchPasswordUsage(outcome.userId);
  const response = NextResponse.json(ok({ userId: outcome.userId, method: 'password' }));
  const established = await establishSession(response, req, outcome.userId, 'password');
  if (established.suspended) {
    return authNoStore(
      NextResponse.json(
        fail({ code: 'auth/account_suspended', message: fa.auth.accountSuspended }),
        { status: 403 },
      ),
    );
  }
  console.info(
    `[auth] password login user=${outcome.userId} identifier=${identifier.kind} mergedGuest=${established.mergedGuest}`,
  );
  return authNoStore(response);
}
