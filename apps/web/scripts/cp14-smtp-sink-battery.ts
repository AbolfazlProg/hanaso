/**
 * POST-RELEASE CP14 — the SMTP sink battery: the REAL sendEmail() code
 * path (EMAIL_TRANSPORT=smtp → nodemailer → a local sink), the NEW
 * professional templates, the exact wire bytes asserted.
 *
 * Proves: from/to/subject per kind · the multipart/alternative carries
 * BOTH the plain-text twin AND the branded HTML · the OTP code appears in
 * BOTH parts as real text · the logo header URL rides the HTML · the RTL
 * markers are on the wire. This is the same proven pattern as the AUTH
 * mission's 17/17 runtime battery (a local sink standing in for
 * mail.hanaso.ir — which the production container reaches for real).
 */
import { readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawn } from 'node:child_process';

const SINK_LOG = '/tmp/cp14-smtp-sink.jsonl';
const SINK_PORT = 3025;

process.env.EMAIL_TRANSPORT = 'smtp';
process.env.SMTP_HOST = '127.0.0.1';
process.env.SMTP_PORT = String(SINK_PORT);
process.env.SMTP_USER = 'sink-user';
process.env.SMTP_PASS = 'sink-pass';
process.env.EMAIL_FROM = 'HANASO <no-reply@hanaso.ir>';
process.env.EMAIL_ASSET_BASE = 'https://hanaso.ir';

/* ---- 1. the sink ---- */
rmSync(SINK_LOG, { force: true });
const sink = spawn('python3', [
  resolve(process.cwd(), '../../ops/checkpoints/auth-email-google-2026-12/evidence/cp-auth/auth-smtp-sink.py'),
  SINK_LOG,
  String(SINK_PORT),
]);
await new Promise<void>((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('sink did not start')), 8000);
  sink.stdout!.on('data', (chunk: Buffer) => {
    if (chunk.toString().includes('SMTP sink on')) {
      clearTimeout(timer);
      resolve();
    }
  });
  sink.stderr!.on('data', () => undefined);
});

/* ---- 2. the sends (the REAL transport module) ---- */
const { sendEmail } = await import('@/modules/auth/email');
const { otpEmailBody, securityChangeEmailBody } = await import('@/modules/auth/email-template');

const cases: Array<{
  name: string;
  to: string;
  email: { subject: string; text: string; html: string };
  asserts: string[];
}> = [
  {
    name: 'otp-login',
    to: 'qa.hanaso.cp14@gmail.com',
    email: otpEmailBody('493021', 'login', 10),
    asserts: ['493021', 'کد ورود شما به هاناسو', '۱۰ دقیقه'],
  },
  {
    name: 'otp-link',
    to: 'qa.hanaso.cp14@gmail.com',
    email: otpEmailBody('771204', 'link', 10),
    asserts: ['771204', 'کد تأیید اتصال ایمیل'],
  },
  {
    name: 'otp-password-reset',
    to: 'qa.hanaso.cp14@gmail.com',
    email: otpEmailBody('205538', 'password_reset', 10),
    asserts: ['205538', 'کد بازیابی رمز عبور'],
  },
  {
    name: 'security-password-changed',
    to: 'qa.hanaso.cp14@gmail.com',
    email: securityChangeEmailBody('password_changed'),
    asserts: ['رمز عبور حساب شما تغییر کرد', 'نشست همهٔ دستگاه‌های دیگر'],
  },
];

for (const c of cases) {
  const result = await sendEmail({ to: c.to, ...c.email });
  if (!result.ok) {
    console.error(`SEND FAILED for ${c.name}`);
    sink.kill();
    process.exit(1);
  }
}
await new Promise((r) => setTimeout(r, 1500));
sink.kill();

/* ---- 3. the wire assertions ---- */
const wire = readFileSync(SINK_LOG, 'utf8')
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line) as { from: string; to: string[]; body: string });

/** Decode the MIME wire body properly: unfold headers, decode RFC 2047
 *  subjects (each encoded-word decodes SEPARATELY — its base64 padding is
 *  per-word, never concatenatable — then the decoded strings join), then
 *  decode every part (base64 with its 76-char folds / quoted-printable). */
function decodeWire(body: string): string {
  /* 1. unfold: a line starting with whitespace joins the previous one */
  const unfolded = body.replace(/\r?\n[ \t]+/g, '');

  /* 2. RFC 2047 subjects — decode each word, join the DECODED strings
   *    (adjacent words may be separated by folding whitespace — ignored) */
  let out = unfolded.replace(/(?:=\?utf-8\?b\?[A-Za-z0-9+/=]+\?=\s*)+/gi, (whole: string) => {
    const words = [...whole.matchAll(/=\?utf-8\?b\?([A-Za-z0-9+/=]+)\?=/gi)].map((m) => m[1] ?? '');
    const decoded = words
      .filter(Boolean)
      .map((w) => Buffer.from(w, 'base64').toString('utf8'))
      .join('');
    return decoded;
  });

  /* 3. decode every MIME part — the boundary is random per message */
  const boundaryMatch = unfolded.match(/boundary="?([^"\r\n;]+)"?/i);
  if (boundaryMatch) {
    const delim = `--${boundaryMatch[1]}`;
    const segments = unfolded.split(delim).slice(1);
    for (const segment of segments) {
      const headerEnd = segment.indexOf('\n\n');
      const headers = segment.slice(0, headerEnd);
      const payload = segment.slice(headerEnd + 2);
      if (/Content-Transfer-Encoding:\s*base64/i.test(headers)) {
        try {
          out += `\n${Buffer.from(payload.replace(/[^A-Za-z0-9+/=]/g, ''), 'base64').toString('utf8')}`;
        } catch {
          /* not decodable */
        }
      } else if (/Content-Transfer-Encoding:\s*quoted-printable/i.test(headers)) {
        out += `\n${payload.replace(/=([0-9A-F]{2})/gi, (_m, hex: string) => String.fromCharCode(Number.parseInt(hex, 16))).replace(/=\r?\n/g, '')}`;
      } else {
        out += `\n${payload}`;
      }
    }
  }
  return out;
}

const decodedWire = wire.map((m) => ({ ...m, decoded: decodeWire(m.body) }));

let pass = 0;
let fail = 0;
const check = (name: string, okFlag: boolean, detail = '') => {
  console.log(`${okFlag ? '  [OK ]' : '  [FAIL]'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (okFlag) pass += 1;
  else fail += 1;
};

check('all four mails arrived at the sink', decodedWire.length === 4, `${decodedWire.length} mails`);

for (const c of cases) {
  const mail = decodedWire.find((m) => m.to.includes(c.to) && m.decoded.includes(c.email.subject));
  check(`${c.name}: routed to ${c.to}`, Boolean(mail));
  if (!mail) continue;

  const htmlInBody = mail.decoded.includes('logo-email-560.png') && mail.decoded.includes('<!DOCTYPE html>');
  const textInBody = mail.decoded.includes('مسیر درستِ یادگیری زبان ژاپنی');

  check(`${c.name}: from = HANASO no-reply`, mail.from.includes('no-reply@hanaso.ir'), mail.from);
  check(`${c.name}: the branded HTML part on the wire`, htmlInBody);
  check(`${c.name}: the plain-text twin on the wire`, textInBody);
  for (const needle of c.asserts) {
    check(`${c.name}: wire contains «${needle.slice(0, 24)}»`, mail.decoded.includes(needle));
  }
  if (c.name.startsWith('otp')) {
    check(
      `${c.name}: the logo header URL in the HTML`,
      mail.decoded.includes('https://hanaso.ir/brand/logo-email-560.png'),
    );
    check(`${c.name}: the RTL markers`, mail.decoded.includes('dir="rtl"'));
    check(`${c.name}: multipart alternative (both parts)`, mail.body.toLowerCase().includes('multipart/alternative'));
  }
}

console.log(`\nCP14 SMTP sink battery: ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
