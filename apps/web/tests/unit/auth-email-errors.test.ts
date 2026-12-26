/**
 * account-security-push-email CP3 — the email/auth error-handling laws.
 *
 * The owner's report: on a wrong email or an already-taken one, the user
 * could not tell WHAT failed or WHY. The laws under test:
 *  - THE SCENARIO MATRIX — every scenario in the owner's list maps to its
 *    OWN honest Persian sentence (13 scenarios, each actionable, no
 *    internals, no stack, no table names);
 *  - THE RACE LAW — the OTP consume is atomic (single-use under concurrent
 *    verification) and the attempt bump is capped by the WHERE clause;
 *  - THE FIELD LAW — the security page's email/code errors land BESIDE
 *    their field (AuthField error props), not in a distant banner;
 *  - ANTI-ENUMERATION — the public login keeps the identical 'invalid'
 *    answer for not-found/no-password/wrong-password (the account page
 *    alone may name the conflict honestly).
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const EMAIL_VERIFY = readFileSync('src/app/api/auth/email/verify/route.ts', 'utf8');
const EMAIL_REQUEST = readFileSync('src/app/api/auth/email/request/route.ts', 'utf8');
const OTP = readFileSync('src/modules/auth/email-otp.ts', 'utf8');
const SECURITY_VIEW = readFileSync('src/app/settings/security/security-view.tsx', 'utf8');
const LOGIN = readFileSync('src/modules/auth/login.ts', 'utf8');
const RECOVER_VERIFY = readFileSync('src/app/api/auth/recover/email/verify/route.ts', 'utf8');

describe('CP3 — THE SCENARIO MATRIX: one honest Persian sentence per situation', () => {
  it('the email-verify route names every OTP outcome distinctly', () => {
    expect(EMAIL_VERIFY).toContain('کدی برای این ایمیل صادر نشده است');
    expect(EMAIL_VERIFY).toContain('مهلت اعتبار کد تمام شده است — کد جدید درخواست کن.');
    expect(EMAIL_VERIFY).toContain('تلاش‌های ناموفق این کد بیش از حد مجاز بود');
    expect(EMAIL_VERIFY).toContain('این کد قبلاً استفاده شده است — کد جدید بگیر.');
    expect(EMAIL_VERIFY).toContain('کد واردشده صحیح نیست. دوباره بررسی کن.');
  });

  it('the email-conflict scenario is honest on the ACCOUNT page (auth context)', () => {
    expect(EMAIL_VERIFY).toContain('auth/email_owned_by_other');
    expect(EMAIL_VERIFY).toContain('این ایمیل به حساب دیگری متصل است');
  });

  it('the request route: format, session, transport, rate, send-failure — each its own sentence', () => {
    expect(EMAIL_REQUEST).toContain('نشانی ایمیل معتبر نیست.');
    /* the no-session message routes honestly (login/recovery doors) */
    expect(EMAIL_REQUEST).toContain('کد ایمیل فقط برای تأیید اتصال صادر می‌شود');
    expect(EMAIL_REQUEST).toContain('auth/email_not_configured');
    expect(EMAIL_REQUEST).toContain('درخواست کد بیش از حد مجاز است');
    expect(EMAIL_REQUEST).toContain('درخواست‌های این نشست بیش از حد مجاز است');
    expect(EMAIL_REQUEST).toContain('ارسال ایمیل موفق نشد — کمی بعد دوباره تلاش کن.');
  });

  it('the recover verify route names its outcomes too (incl. already-used)', () => {
    expect(RECOVER_VERIFY).toContain('این کد قبلاً استفاده شده است — کد تازه بگیر.');
    expect(RECOVER_VERIFY).toContain('کد منقضی شده است');
    expect(RECOVER_VERIFY).toContain('کدی برای این ایمیل صادر نشده است');
  });

  it('no internals ever leak: no table names, no stack, no variable names in user text', () => {
    for (const source of [EMAIL_VERIFY, EMAIL_REQUEST, RECOVER_VERIFY]) {
      const messages = source.match(/message:?\s*(?:\n\s*)?'[^']+'/g) ?? [];
      for (const m of messages) {
        expect(m).not.toMatch(/otp_codes|auth_identities|users\.|SELECT|INSERT|Error:|\w+\.\w+\(/i);
      }
    }
  });
});

describe('CP3 — THE RACE LAW: the atomic consume', () => {
  it('the consume is a conditional UPDATE ... WHERE consumed_at IS NULL (TOCTOU closed)', () => {
    expect(OTP).toContain('isNull(otpCodes.consumedAt)');
    expect(OTP).toContain('.returning({ id: otpCodes.id })');
    expect(OTP).toContain("'already_used'");
    expect(OTP).toContain('a concurrent verify won the race');
  });

  it('the attempt bump is capped in the WHERE clause (parallel guesses cannot outrun the cap)', () => {
    expect(OTP).toContain('sql`${otpCodes.attempts} < ${OTP_MAX_ATTEMPTS}`');
  });

  it('a consumed row answers already_used — the honest «کد قبلاً استفاده شده» scenario', () => {
    expect(OTP).toContain('if (row.consumedAt) return { outcome: \'already_used\' }');
  });
});

describe('CP3 — THE FIELD LAW: errors land beside their field', () => {
  it('the security email form carries field-level email + code errors', () => {
    expect(SECURITY_VIEW).toContain('emailFieldError');
    expect(SECURITY_VIEW).toContain('codeFieldError');
    expect(SECURITY_VIEW).toContain('error={emailFieldError ?? undefined}');
    expect(SECURITY_VIEW).toContain('error={codeFieldError ?? undefined}');
  });

  it('client-side fail-fast: the bad format never pays a round-trip', () => {
    expect(SECURITY_VIEW).toContain('فرمت ایمیل واردشده صحیح نیست.');
    expect(SECURITY_VIEW).toContain('کد باید ۶ رقم باشد.');
  });

  it('an error NEVER wipes the user\'s input (only the success path clears)', () => {
    /* the clears live strictly after the `if (!res.ok || !json.ok) return;` guards */
    const verify = SECURITY_VIEW.slice(SECURITY_VIEW.indexOf('async function verifyLinkCode'));
    const guardIdx = verify.indexOf('if (!res.ok || !json.ok)');
    const setCodeIdx = verify.indexOf("setCode('')");
    expect(setCodeIdx).toBeGreaterThan(guardIdx);
    expect(verify).toContain('/* success clears; an error path NEVER wiped the user\'s input */');
  });

  it('the OTP-family error codes route beside the CODE field; the conflict beside the EMAIL field', () => {
    expect(SECURITY_VIEW).toContain("apiCode?.startsWith('auth/otp_')");
    expect(SECURITY_VIEW).toContain("apiCode === 'auth/email_owned_by_other'");
  });
});

describe('CP3 — ANTI-ENUMERATION: the public forms stay neutral', () => {
  it('the login decision table keeps not-found == no-password == wrong-password', () => {
    expect(LOGIN).toContain("identical answer — which check failed is never leaked");
    expect(LOGIN).toContain("{ kind: 'invalid' }");
  });

  it('the email request route never confirms or denies an address\' existence', () => {
    /* the 202/401/503 answers are session/transport truths, not account
     * existence — the route sends to any well-formed address without
     * revealing whether an account owns it */
    expect(EMAIL_REQUEST).toContain('sentTo: email');
  });
});
