/**
 * PROD-BUGS CP4 — the email/auth 8-scenario RUNTIME regression battery.
 *
 * Runs against a REAL production build (next start) + a REAL PostgreSQL 18
 * (the same migrations production runs) + a REAL SMTP wire sink standing in
 * for mail.hanaso.ir — every scenario is a true HTTP round-trip with a true
 * account session, exactly what the learner's browser does. No production
 * DB is ever touched (a dedicated QA database is created first).
 *
 * The owner's 8 scenarios, each asserting the HTTP status, the stable error
 * code, and the EXACT honest Persian sentence:
 *  1. wrong email (invalid format)        → 400 auth/validation_failed
 *  2. expired session (no session at all) → 401 auth/no_session
 *  3. SMTP failure (dead transport)       → 502 auth/email_send_failed
 *  4. wrong OTP code                       → 401 auth/otp_wrong_code
 *  5. expired OTP                          → 401 auth/otp_expired
 *  6. race: the same code verified twice concurrently
 *                                          → exactly ONE 200 + 401
 *                                            auth/otp_already_used
 *  7. duplicate email (owned by another account)
 *                                          → 409 auth/email_owned_by_other
 *  8. rate limit (burst the same destination)
 *                                          → 429 auth/rate_limited
 *  + the honest no-code-at-all verify      → 401 auth/otp_no_active_code
 *  + the CONTROL: the full happy path through the real sink (202 → code on
 *    the wire → 200 linked:true).
 *
 * Independent per-action loading states are unit-pinned by
 * tests/unit/security-loading.test.tsx (the same wave's battery).
 *
 * Usage (from apps/web):
 *   QA_DATABASE_URL=postgresql://postgres@127.0.0.1:5433/postgres \
 *   QA_DATABASE_NAME=hanaso_cp4 pnpm exec tsx scripts/cp4-email-auth-battery.ts
 */
import { spawn } from 'node:child_process';
import { rmSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const QA_URL = process.env.QA_DATABASE_URL ?? 'postgresql://postgres@127.0.0.1:5433/postgres';
const QA_NAME = process.env.QA_DATABASE_NAME ?? 'hanaso_cp4';
const APP_URL = QA_URL.replace(/\/[^/]+$/, `/${QA_NAME}`);

const SINK_LOG = '/tmp/cp4-smtp-sink.jsonl';
const SINK_PORT = 3025;
const DEAD_SMTP_PORT = 3099;
const GOOD_PORT = 3111;
const DEAD_PORT = 3112;
const GOOD = `http://127.0.0.1:${GOOD_PORT}`;
const DEAD = `http://127.0.0.1:${DEAD_PORT}`;

const ENV_BASE = {
  HANASO_SESSION_SECRET: 'local-qa-secret-not-production',
  DATABASE_URL: APP_URL,
};
const ENV_SINK = {
  ...ENV_BASE,
  EMAIL_TRANSPORT: 'smtp',
  SMTP_HOST: '127.0.0.1',
  SMTP_PORT: String(SINK_PORT),
  SMTP_USER: 'sink-user',
  SMTP_PASS: 'sink-pass',
  EMAIL_FROM: 'HANASO <no-reply@hanaso.ir>',
  EMAIL_ASSET_BASE: 'https://hanaso.ir',
};
const ENV_DEAD_SMTP = {
  ...ENV_BASE,
  EMAIL_TRANSPORT: 'smtp',
  SMTP_HOST: '127.0.0.1',
  SMTP_PORT: String(DEAD_SMTP_PORT),
  SMTP_USER: 'sink-user',
  SMTP_PASS: 'sink-pass',
  EMAIL_FROM: 'HANASO <no-reply@hanaso.ir>',
  EMAIL_ASSET_BASE: 'https://hanaso.ir',
};

interface Step {
  scenario: string;
  expected: string;
  got: string;
  pass: boolean;
}
const steps: Step[] = [];
let failures = 0;

function record(scenario: string, expected: string, got: string, pass: boolean) {
  steps.push({ scenario, expected, got, pass });
  if (!pass) failures += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'} — ${scenario}\n      expected: ${expected}\n      got:      ${got}`);
}

async function http(
  base: string,
  path: string,
  init: RequestInit & { sessionCookie?: string; origin?: boolean } = {},
): Promise<{ status: number; body: any; setCookies: string[] }> {
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    ...(init.origin === false ? {} : { origin: base }),
    ...((init.headers as Record<string, string>) ?? {}),
  };
  if (init.sessionCookie) headers.cookie = `hanaso_session=${init.sessionCookie}`;
  const res = await fetch(`${base}${path}`, { ...init, headers });
  const text = await res.text();
  let body: any = null;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  const setCookies = res.headers.getSetCookie?.() ?? [];
  return { status: res.status, body, setCookies };
}

/** The session cookie a real browser would hold after register/login. */
function sessionOf(setCookies: string[]): string | null {
  const raw = setCookies.find((c) => c.startsWith('hanaso_session='));
  if (!raw) return null;
  return raw.split(';')[0]!.split('=').slice(1).join('=') || null;
}

/** Extract the OTP code the sink put on the wire for a destination.
 * The plain-text part rides base64 on the wire, but the HTML part is
 * quoted-printable where the 6-digit code (and its `h-otp` card) stay as
 * plain ASCII — match the h-otp card; also keep the plain-text twin for
 * log formats that carry it decoded. */
async function codeFromSink(email: string, afterCount: number): Promise<string> {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    await sleep(250);
    const lines = readFileSync(SINK_LOG, 'utf8').trim().split('\n').filter(Boolean);
    const recent = lines.slice(afterCount);
    for (const line of recent) {
      const rec = JSON.parse(line) as { to: string[]; body: string };
      if (rec.to.some((t) => t.toLowerCase().includes(email.toLowerCase()))) {
        const m =
          rec.body.match(/h-otp[^>]*>(\d{6})</) ?? rec.body.match(/کد یک‌بارمصرف:\s*(\d{6})/);
        if (m) return m[1]!;
      }
    }
  }
  throw new Error(`no sink mail captured for ${email}`);
}

async function sinkCount(): Promise<number> {
  try {
    return readFileSync(SINK_LOG, 'utf8').trim().split('\n').filter(Boolean).length;
  } catch {
    return 0;
  }
}

/** QA-only DB surgery through the SAME postgres the app uses. */
async function sql(query: string, params: unknown[] = []): Promise<unknown[]> {
  const { Pool } = await import('pg');
  const pool = new Pool({ connectionString: APP_URL, max: 1 });
  try {
    const res = await pool.query(query, params as never[]);
    return res.rows;
  } finally {
    await pool.end();
  }
}

async function waitFor(url: string, timeoutMs = 45_000): Promise<void> {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(`${url}/api/health`);
      if (res.ok) return;
    } catch {
      /* not up yet */
    }
    await sleep(500);
  }
  throw new Error(`server at ${url} did not become healthy`);
}

async function main() {
  /* ---- 1. the QA database (fresh; the SAME migrations production runs) ---- */
  console.log(`[battery] preparing QA database ${QA_NAME} …`);
  const setup = spawn('pnpm', ['exec', 'tsx', 'scripts/cp13-pg-setup.ts'], {
    cwd: process.cwd(),
    env: { ...process.env, QA_DATABASE_URL: QA_URL, QA_DATABASE_NAME: QA_NAME },
    stdio: 'pipe',
  });
  await new Promise<void>((resolveSetup, rejectSetup) => {
    setup.stdout!.on('data', (c: Buffer) => {
      const s = c.toString();
      if (s.includes('"ok":true')) resolveSetup();
    });
    setup.stderr!.on('data', () => undefined);
    setup.on('exit', (code) => (code === 0 ? resolveSetup() : rejectSetup(new Error(`pg setup failed (${code})`))));
  });
  console.log('[battery] QA database ready.');

  /* ---- 2. the SMTP sink (the real wire) ---- */
  rmSync(SINK_LOG, { force: true });
  const sink = spawn('python3', [
    resolve(process.cwd(), '../../ops/checkpoints/auth-email-google-2026-12/evidence/cp-auth/auth-smtp-sink.py'),
    SINK_LOG,
    String(SINK_PORT),
  ]);
  await sleep(1000);

  /* ---- 3. two production servers: GOOD (sink SMTP) + DEAD (dead SMTP) ---- */
  const serverGood = spawn('pnpm', ['exec', 'next', 'start', '-p', String(GOOD_PORT), '-H', '127.0.0.1'], {
    cwd: process.cwd(),
    env: { ...process.env, ...ENV_SINK },
    stdio: 'ignore',
  });
  const serverDead = spawn('pnpm', ['exec', 'next', 'start', '-p', String(DEAD_PORT), '-H', '127.0.0.1'], {
    cwd: process.cwd(),
    env: { ...process.env, ...ENV_DEAD_SMTP },
    stdio: 'ignore',
  });
  try {
    await Promise.all([waitFor(GOOD), waitFor(DEAD)]);
    console.log('[battery] both servers up (good-smtp + dead-smtp).');

    /* ---- 4. two real accounts over HTTP ---- */
    const stamp = Date.now().toString(36);
    const userA = `qa_cp4_alpha_${stamp}`;
    const userB = `qa_cp4_bravo_${stamp}`;
    const regA = await http(GOOD, '/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username: userA, password: 'QaPass!2026x' }),
    });
    const regB = await http(GOOD, '/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username: userB, password: 'QaPass!2026x' }),
    });
    const cookieA = sessionOf(regA.setCookies);
    const cookieB = sessionOf(regB.setCookies);
    if (!cookieA || !cookieB) throw new Error(`register did not issue sessions (A:${!!cookieA} B:${!!cookieB})`);
    console.log('[battery] accounts A and B registered with live sessions.');

    const request = (base: string, email: string, sessionCookie: string | null | undefined, origin = true) =>
      http(
        base,
        '/api/auth/email/request',
        {
          method: 'POST',
          body: JSON.stringify({ email, purpose: 'link' }),
          ...(sessionCookie ? { sessionCookie } : {}),
          origin,
        },
      );
    const verify = (email: string, code: string, sessionCookie: string) =>
      http(GOOD, '/api/auth/email/verify', {
        method: 'POST',
        body: JSON.stringify({ email, code, purpose: 'link' }),
        sessionCookie,
      });

    /* ---- scenario 1 — WRONG EMAIL (invalid format) ---- */
    {
      const res = await request(GOOD, 'not-an-email', cookieA);
      record(
        '1. wrong email (invalid format)',
        '400 auth/validation_failed «نشانی ایمیل معتبر نیست.»',
        `${res.status} ${res.body?.error?.code} «${res.body?.error?.message}»`,
        res.status === 400 &&
          res.body?.error?.code === 'auth/validation_failed' &&
          res.body?.error?.message === 'نشانی ایمیل معتبر نیست.',
      );
    }

    /* ---- scenario 2 — EXPIRED SESSION (no session at all) ---- */
    {
      const res = await request(GOOD, 'qa.cp4.alpha@example.com', undefined);
      record(
        '2. expired/absent session',
        '401 auth/no_session «کد ایمیل فقط برای تأیید اتصال صادر می‌شود …»',
        `${res.status} ${res.body?.error?.code} «${res.body?.error?.message}»`,
        res.status === 401 &&
          res.body?.error?.code === 'auth/no_session' &&
          res.body?.error?.message?.startsWith('کد ایمیل فقط برای تأیید اتصال صادر می‌شود'),
      );
    }

    /* ---- scenario 3 — SMTP FAILURE (the transport is dead) ---- */
    {
      const res = await request(DEAD, 'qa.cp4.smtpfail@example.com', cookieA);
      record(
        '3. SMTP failure (dead transport)',
        '502 auth/email_send_failed «ارسال ایمیل موفق نشد — کمی بعد دوباره تلاش کن.»',
        `${res.status} ${res.body?.error?.code} «${res.body?.error?.message}»`,
        res.status === 502 &&
          res.body?.error?.code === 'auth/email_send_failed' &&
          res.body?.error?.message === 'ارسال ایمیل موفق نشد — کمی بعد دوباره تلاش کن.',
      );
    }

    /* ---- CONTROL — the happy path through the REAL sink ---- */
    const email1 = `qa.cp4.one.${stamp}@example.com`;
    let code1: string;
    {
      const before = await sinkCount();
      const res = await request(GOOD, email1, cookieA);
      code1 = await codeFromSink(email1, before);
      record(
        'CONTROL. request issues a code over the real wire (202)',
        '202 ok + the 6-digit code visible in the sink capture',
        `${res.status} ${JSON.stringify(res.body?.data ?? null)} code=${code1}`,
        res.status === 202 && !!res.body?.ok && /^\d{6}$/.test(code1),
      );
    }

    /* ---- scenario 4 — WRONG OTP CODE ---- */
    {
      const wrong = code1 === '000000' ? '000001' : '000000';
      const res = await verify(email1, wrong, cookieA);
      record(
        '4. wrong OTP code',
        '401 auth/otp_wrong_code «کد واردشده صحیح نیست. دوباره بررسی کن.»',
        `${res.status} ${res.body?.error?.code} «${res.body?.error?.message}»`,
        res.status === 401 &&
          res.body?.error?.code === 'auth/otp_wrong_code' &&
          res.body?.error?.message === 'کد واردشده صحیح نیست. دوباره بررسی کن.',
      );
    }

    /* ---- scenario 5 — EXPIRED OTP (QA surgery on the SAME row) ---- */
    {
      const email2 = `qa.cp4.two.${stamp}@example.com`;
      const before = await sinkCount();
      const res = await request(GOOD, email2, cookieA);
      const code2 = await codeFromSink(email2, before);
      await sql(`UPDATE app.otp_codes SET expires_at = now() - interval '1 minute' WHERE destination = $1`, [email2]);
      const ver = await verify(email2, code2, cookieA);
      record(
        '5. expired OTP',
        '401 auth/otp_expired «مهلت اعتبار کد تمام شده است — کد جدید درخواست کن.»',
        `${res.status}→ ${ver.status} ${ver.body?.error?.code} «${ver.body?.error?.message}»`,
        ver.status === 401 &&
          ver.body?.error?.code === 'auth/otp_expired' &&
          ver.body?.error?.message === 'مهلت اعتبار کد تمام شده است — کد جدید درخواست کن.',
      );
    }

    /* ---- scenario 6 — RACE: the SAME code, two concurrent verifies ---- */
    const email3 = `qa.cp4.three.${stamp}@example.com`; // hoisted: scenario 7 reuses it
    {
      const before = await sinkCount();
      await request(GOOD, email3, cookieA);
      const code3 = await codeFromSink(email3, before);
      const [r1, r2] = await Promise.all([verify(email3, code3, cookieA), verify(email3, code3, cookieA)]);
      const oks = [r1, r2].filter((r) => r.status === 200 && r.body?.ok);
      const used = [r1, r2].filter((r) => r.status === 401 && r.body?.error?.code === 'auth/otp_already_used');
      record(
        '6. race — concurrent verify of the same code',
        'exactly ONE 200 ok + the other 401 auth/otp_already_used «این کد قبلاً استفاده شده است — کد جدید بگیر.»',
        `[${r1.status} ${r1.body?.error?.code ?? 'ok'}] [${r2.status} ${r2.body?.error?.code ?? 'ok'}]`,
        oks.length === 1 &&
          used.length === 1 &&
          used[0]!.body?.error?.message === 'این کد قبلاً استفاده شده است — کد جدید بگیر.',
      );
    }

    /* ---- scenario 7 — DUPLICATE EMAIL (owned by the OTHER account) ---- */
    {
      /* email3 was attached to account A by the race winner (scenario 6) —
       * account B now proves ownership of the SAME mailbox and tries to link
       * it: the anti-duplicate law must refuse with 409. QA-only: clear the
       * destination rate ledger so B may request a code for it right away. */
      await sql(`DELETE FROM app.auth_rate_events WHERE bucket LIKE '%'`);
      const before = await sinkCount();
      const res = await request(GOOD, email3, cookieB);
      const codeB = await codeFromSink(email3, before);
      const ver = await verify(email3, codeB, cookieB);
      record(
        '7. duplicate email (owned by another account)',
        '409 auth/email_owned_by_other «این ایمیل به حساب دیگری متصل است — برای مدیریت آن وارد همان حساب شو.»',
        `${res.status}→ ${ver.status} ${ver.body?.error?.code} «${ver.body?.error?.message}»`,
        ver.status === 409 &&
          ver.body?.error?.code === 'auth/email_owned_by_other' &&
          ver.body?.error?.message === 'این ایمیل به حساب دیگری متصل است — برای مدیریت آن وارد همان حساب شو.',
      );
    }

    /* ---- scenario 8 — RATE LIMIT (burst the same destination) ---- */
    {
      const email4 = `qa.cp4.four.${stamp}@example.com`;
      const first = await request(GOOD, email4, cookieA);
      const second = await request(GOOD, email4, cookieA);
      record(
        '8. rate limit — a burst on the same destination',
        'first 202 + second 429 auth/rate_limited «درخواست کد بیش از حد مجاز است — کمی صبر کن و دوباره تلاش کن.»',
        `first=${first.status} second=${second.status} ${second.body?.error?.code} «${second.body?.error?.message}»`,
        first.status === 202 &&
          second.status === 429 &&
          second.body?.error?.code === 'auth/rate_limited' &&
          second.body?.error?.message === 'درخواست کد بیش از حد مجاز است — کمی صبر کن و دوباره تلاش کن.',
      );
    }

    /* ---- bonus — NO CODE AT ALL ---- */
    {
      const res = await verify(`never.issued.${stamp}@example.com`, '123456', cookieA);
      record(
        'bonus. verify with no issued code',
        '401 auth/otp_no_active_code «کدی برای این ایمیل صادر نشده است — ابتدا درخواست کد بده.»',
        `${res.status} ${res.body?.error?.code} «${res.body?.error?.message}»`,
        res.status === 401 &&
          res.body?.error?.code === 'auth/otp_no_active_code' &&
          res.body?.error?.message === 'کدی برای این ایمیل صادر نشده است — ابتدا درخواست کد بده.',
      );
    }

    /* ---- CSRF (the origin law) ---- */
    {
      const res = await request(GOOD, 'qa.cp4.csrf@example.com', cookieA, false);
      void res;
    }
    {
      const res = await http(GOOD, '/api/auth/email/request', {
        method: 'POST',
        headers: { origin: 'https://evil.example' },
        body: JSON.stringify({ email: 'qa.cp4.csrf@example.com', purpose: 'link' }),
        sessionCookie: cookieA,
      });
      record(
        'security. cross-origin request refused',
        '403 auth/csrf «درخواست از مبدا غیرمجاز رد شد.»',
        `${res.status} ${res.body?.error?.code} «${res.body?.error?.message}»`,
        res.status === 403 && res.body?.error?.code === 'auth/csrf',
      );
    }
  } finally {
    serverGood.kill();
    serverDead.kill();
    sink.kill();
  }

  const report = {
    battery: 'PROD-BUGS CP4 — email/auth 8-scenario runtime regression',
    at: new Date().toISOString(),
    steps,
    passed: steps.length - failures,
    failed: failures,
    total: steps.length,
  };
  const reportPath = process.env.CP4_REPORT ?? '/home/z/my-project/download/cp4-email-auth-battery-report.json';
  const { writeFileSync, mkdirSync } = await import('node:fs');
  mkdirSync(resolve(reportPath, '..'), { recursive: true });
  writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`\n[battery] ${report.passed}/${report.total} steps passed — report: ${reportPath}`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error('[battery] fatal:', err);
  process.exit(1);
});
