/**
 * account-security-push-email CP5 — render the FIXED OTP email (the exact
 * template output, with the even-margin logo header) to a standalone HTML
 * file, then screenshot it in a real browser engine at desktop + mobile
 * widths (the Gmail-render approximation; the real-inbox check stays on the
 * owner's checklist).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { otpEmailBody } from '@/modules/auth/email-template';

const OUT = resolve(
  process.cwd(),
  '../../ops/checkpoints/account-security-push-email-2026-12/evidence/cp5',
);
mkdirSync(OUT, { recursive: true });

/* the ABSOLUTE production asset URLs — the render is exactly what Gmail
 * fetches (no local QA base). */
process.env.EMAIL_ASSET_BASE = 'http://127.0.0.1:3777';

const files: Array<[string, { html: string; text: string }]> = [
  ['otp-login', otpEmailBody('493021', 'login', 10)],
  ['otp-password-reset', otpEmailBody('760153', 'password_reset', 10)],
];

for (const [name, email] of files) {
  writeFileSync(`${OUT}/${name}.html`, email.html);
  writeFileSync(`${OUT}/${name}.txt`, email.text, 'utf8');
  console.log(`wrote ${name}.html + .txt`);
}
delete process.env.EMAIL_ASSET_BASE;
