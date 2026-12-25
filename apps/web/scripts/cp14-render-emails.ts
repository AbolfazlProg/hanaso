/**
 * POST-RELEASE CP14 — render the four email kinds (the exact template
 * output) to standalone HTML files for the browser visual QA.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { otpEmailBody, securityChangeEmailBody } from '@/modules/auth/email-template';

const OUT = resolve(process.cwd(), '../../ops/checkpoints/post-release-fixes-2026-12/evidence/cp14');
mkdirSync(OUT, { recursive: true });

process.env.EMAIL_ASSET_BASE = 'http://127.0.0.1:3000';

const files: Array<[string, { html: string; text: string }]> = [
  ['otp-login', otpEmailBody('493021', 'login', 10)],
  ['otp-link', otpEmailBody('493021', 'link', 10)],
  ['otp-password-reset', otpEmailBody('493021', 'password_reset', 10)],
  ['security-password-changed', securityChangeEmailBody('password_changed')],
];

for (const [name, email] of files) {
  writeFileSync(`${OUT}/${name}.html`, email.html);
  writeFileSync(`${OUT}/${name}.txt`, email.text, 'utf8');
  console.log(`wrote ${name}.html + .txt`);
}
delete process.env.EMAIL_ASSET_BASE;
