/**
 * HANASO — SMTP bridge-TLS integration RUNNER (POST-RELEASE CP20).
 *
 * This file is NOT a spec: it is spawned as a CHILD PROCESS by
 * tests/integration/smtp-bridge-tls.spec.ts. Why a child: the test's trust
 * anchor must ride `NODE_EXTRA_CA_CERTS` at process STARTUP (Node reads it
 * once — setting it at runtime inside the spec's worker is silently
 * ignored), and the worker's root store must stay unpolluted for the rest
 * of the suite.
 *
 * The runner exercises the REAL product path — `sendEmail()` →
 * `smtpTransportOptions()` → nodemailer — against the spec's local
 * SMTP+STARTTLS sink, with the production bridge shape:
 *   SMTP_CONNECT_HOST=127.0.0.1  (the TCP target — where the sink listens)
 *   SMTP_HOST=mail.hanaso.test   (the TLS identity — servername/SNI + cert CN)
 *
 * The verdict is printed as ONE JSON line on stdout (never secrets).
 */
import { sendEmail } from '../../src/modules/auth/email';

async function main(): Promise<void> {
  const result = await sendEmail({
    to: process.env.RUN_TO ?? 'qa-inbox@hanaso.test',
    subject: process.env.RUN_SUBJECT ?? 'CP20 SMTP bridge TLS integration',
    text: 'bridge-tls integration leg — real sendEmail path',
    html: '<p>bridge-tls integration leg — real sendEmail path</p>',
  });
  process.stdout.write(`\nRUNNER-RESULT ${JSON.stringify(result)}\n`);
}

main().catch((e: unknown) => {
  process.stdout.write(
    `\nRUNNER-RESULT ${JSON.stringify({ ok: false, reason: 'runner_threw', error: String((e as Error)?.message ?? e) })}\n`,
  );
});
