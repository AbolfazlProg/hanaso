/**
 * HANASO — Email login/link transport (M1 · AUTH-ACCOUNTS — mission §۱-ج).
 *
 * Full infrastructure, honest activation state:
 *  - transport is chosen by env (`EMAIL_TRANSPORT=none|resend|smtp`) — none is
 *    the default and every login attempt then answers 503 with a clear
 *    Persian message: the method EXISTS but is not activated. No code is
 *    generated, no row is written, no fake success is ever returned (owner
 *    rule: without credentials there must be no fake login).
 *  - `resend` → pure HTTPS via fetch (zero deps): POST /v1/email with the
 *    API key from RESEND_API_KEY.
 *  - `smtp` → nodemailer (pure-JS) with SMTP_HOST/PORT/USER/PASS, TLS for
 *    465, STARTTLS for 587, from EMAIL_FROM.
 *  - The OTP itself lives in otp_codes hashed (scrypt) — see email-otp.ts.
 */
import type { SendResult } from './email-otp';
import { otpEmailBody } from './email-template';

export type EmailTransportKind = 'none' | 'resend' | 'smtp';

/** The nodemailer transport options for the SMTP leg — a pure law (unit-
 * pinned): the TCP target, the implicit-TLS switch, and the TLS identity.
 *
 * POST-RELEASE CP20 — nodemailer ≥10 resolves hostnames with dns.resolve4/6
 * FIRST (public DNS) and only falls back to dns.lookup (/etc/hosts) when DNS
 * itself fails. The production bridge route (extra_hosts
 * `mail.hanaso.ir:172.18.0.1` → the host's Postfix, which never listens on
 * the public interface) therefore never applies to the real send path: the
 * connection goes to the PUBLIC mail.hanaso.ir IP and is refused
 * (ECONNREFUSED — proven live on production, 2026-12-25). SMTP_CONNECT_HOST
 * (deployment-only, e.g. 172.18.0.1) pins the TCP target while
 * tls.servername keeps the TLS identity on SMTP_HOST (the mail.hanaso.ir
 * certificate still validates). Unset → the previous behavior (QA sinks and
 * local dev use IP hosts, which nodemailer never re-resolves). */
export function smtpTransportOptions(env: {
  SMTP_HOST?: string;
  SMTP_CONNECT_HOST?: string;
  SMTP_PORT?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
}): {
  host: string;
  port: number;
  secure: boolean;
  tls?: { servername: string };
  auth: { user: string; pass: string };
} {
  const port = Number(env.SMTP_PORT);
  const host = env.SMTP_HOST ?? '';
  const connectHost = env.SMTP_CONNECT_HOST || host;
  const connectHostIsIp = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(connectHost);
  const pinServername = host !== '' && connectHost !== host && connectHostIsIp;
  return {
    host: connectHost,
    port,
    secure: port === 465,
    ...(pinServername ? { tls: { servername: host } } : {}),
    auth: { user: env.SMTP_USER ?? '', pass: env.SMTP_PASS ?? '' },
  };
}

export interface EmailTransportInfo {
  readonly kind: EmailTransportKind;
  readonly configured: boolean;
  readonly missing: string[];
}

/** Read the transport decision + the exact missing variables (for ops, never leaked to end users). */
export function emailTransportInfo(): EmailTransportInfo {
  const kind = (process.env.EMAIL_TRANSPORT ?? 'none') as EmailTransportKind;
  if (kind === 'resend') {
    const missing: string[] = [];
    if (!process.env.RESEND_API_KEY) missing.push('RESEND_API_KEY');
    if (!process.env.EMAIL_FROM) missing.push('EMAIL_FROM');
    return { kind, configured: missing.length === 0, missing };
  }
  if (kind === 'smtp') {
    const missing: string[] = [];
    if (!process.env.SMTP_HOST) missing.push('SMTP_HOST');
    if (!process.env.SMTP_PORT) missing.push('SMTP_PORT');
    if (!process.env.SMTP_USER) missing.push('SMTP_USER');
    if (!process.env.SMTP_PASS) missing.push('SMTP_PASS');
    if (!process.env.EMAIL_FROM) missing.push('EMAIL_FROM');
    return { kind, configured: missing.length === 0, missing };
  }
  return { kind: 'none', configured: false, missing: ['EMAIL_TRANSPORT'] };
}

/** The sender identity (also the config probe — empty means misconfigured). */
export function emailFrom(): string {
  return process.env.EMAIL_FROM ?? 'HANASO <no-reply@hanaso.ir>';
}

/* CP14 (2026-12-25): the professional branded templates live in
 * email-template.ts — one frame (logo header + Aizen palette + RTL +
 * Gmail/Outlook-safe tables + plain-text twin) for every email kind.
 * This re-export keeps the callers' import surface unchanged. */
export { otpEmailBody };
export { securityChangeEmailBody, type OtpPurpose, type SecurityChangeKind } from './email-template';

/**
 * Send one email through the configured transport.
 * `simulate` (tests only) captures instead of sending — never available in production.
 */
export async function sendEmail(
  input: { to: string; subject: string; text: string; html: string },
  options: { simulate?: (m: { to: string; subject: string }) => void } = {},
): Promise<SendResult> {
  if (process.env.NODE_ENV === 'production' && options.simulate) {
    return { ok: false, reason: 'transport_not_configured' };
  }
  if (options.simulate) {
    options.simulate({ to: input.to, subject: input.subject });
    return { ok: true };
  }
  const info = emailTransportInfo();
  if (!info.configured) return { ok: false, reason: 'transport_not_configured' };
  try {
    if (info.kind === 'resend') {
      return await sendViaResend(input);
    }
    return await sendViaSmtp(input);
  } catch {
    // never leak provider internals to callers — ops reads the container log
    return { ok: false, reason: 'send_failed' };
  }
}

async function sendViaResend(input: { to: string; subject: string; text: string; html: string }): Promise<SendResult> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: emailFrom(),
      to: [input.to],
      subject: input.subject,
      text: input.text,
      html: input.html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) return { ok: false, reason: 'send_failed' };
  return { ok: true };
}

async function sendViaSmtp(input: { to: string; subject: string; text: string; html: string }): Promise<SendResult> {
  const nodemailer = await import('nodemailer');
  const transport = nodemailer.createTransport(
    smtpTransportOptions({
      SMTP_HOST: process.env.SMTP_HOST,
      SMTP_CONNECT_HOST: process.env.SMTP_CONNECT_HOST,
      SMTP_PORT: process.env.SMTP_PORT,
      SMTP_USER: process.env.SMTP_USER,
      SMTP_PASS: process.env.SMTP_PASS,
    }),
  );
  await transport.sendMail({
    from: emailFrom(),
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html,
  });
  return { ok: true };
}
