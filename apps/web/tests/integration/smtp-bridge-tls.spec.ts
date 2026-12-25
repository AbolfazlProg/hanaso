/**
 * HANASO — SMTP bridge-TLS INTEGRATION (POST-RELEASE CP20, 2026-12-25).
 *
 * The production bug this spec pins: nodemailer ≥ 10 resolves the SMTP
 * hostname with dns.resolve4/resolve6 FIRST — public DNS — and only falls
 * back to dns.lookup (/etc/hosts, Docker extra_hosts) when DNS itself
 * fails. On the production host Postfix listens ONLY on the docker-bridge
 * gateway (172.18.0.1) + loopback, never on the public interface, so the
 * resolve4 answer (the public mail.hanaso.ir IP) refuses the connection
 * (ECONNREFUSED — proven live on production). The product fix
 * (`smtpTransportOptions`, unit-pinned in auth-email-sms.test.ts) splits
 * the two roles:
 *   SMTP_CONNECT_HOST — deployment-only — the TCP target (e.g. 172.18.0.1)
 *   SMTP_HOST — the TLS identity (tls.servername for SNI + cert validation)
 *
 * This spec proves the law END-TO-END through the REAL sendEmail() →
 * nodemailer path against a REAL local SMTP+STARTTLS sink with a REAL
 * test CA chain (generated per run; the child process trusts it via
 * NODE_EXTRA_CA_CERTS at startup — Node ignores the var at runtime, hence
 * the child runner in tests/fixtures/smtp-bridge-tls.runner.ts):
 *
 *  1. THE BRIDGE SHAPE DELIVERS: connect to the IP target, STARTTLS with
 *     SNI == SMTP_HOST (never the connect IP), strict validation ACCEPTED,
 *     AUTH + envelope + body all delivered — sendEmail() answers ok.
 *  2. THE IDENTITY IS VALIDATED, NEVER BYPASSED: the same CA, but
 *     SMTP_HOST points at a name NOT on the certificate → the TLS
 *     handshake fails → sendEmail() answers send_failed. No
 *     rejectUnauthorized anywhere — the option object carries ONLY the
 *     servername pin (unit-pinned too).
 *  3. UNSET = THE PREVIOUS BEHAVIOR: without SMTP_CONNECT_HOST nothing
 *     re-routes — the unresolvable .test hostname fails honestly and the
 *     sink observes ZERO connections (no hidden fallback, no fake success).
 */
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import tls from 'node:tls';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const SMTP_HOST = 'mail.hanaso.test'; // RFC 6761 reserved TLD — never resolves
const WRONG_TLS_NAME = 'wrong.hanaso.test';
const SMTP_USER = 'qa';
const SMTP_PASS = 'qa-pass';
const EMAIL_FROM = 'HANASO <no-reply@hanaso.test>';
const RUN_TO = 'qa-inbox@hanaso.test';

/** What the sink observed on the wire (asserted after each leg). */
interface SinkRecord {
  connections: number;
  starttls: number;
  secured: number;
  sniNames: string[];
  tlsProtocols: string[];
  tlsFailures: number;
  authAccepted: string[];
  authRejected: number;
  mailFrom: string[];
  rcptTo: string[];
  data: string[];
}

interface Sink {
  readonly record: SinkRecord;
  readonly port: number;
  close(): void;
}

/** A real SMTP+STARTTLS server on 127.0.0.1 (ephemeral port) capturing the wire. */
function startSink(cert: string, key: string): Promise<Sink> {
  const record: SinkRecord = {
    connections: 0,
    starttls: 0,
    secured: 0,
    sniNames: [],
    tlsProtocols: [],
    tlsFailures: 0,
    authAccepted: [],
    authRejected: 0,
    mailFrom: [],
    rcptTo: [],
    data: [],
  };
  return new Promise((resolve, reject) => {
    const server = net.createServer((sock) => {
      record.connections += 1;
      let buf = '';
      let inData = false;
      let dataLines: string[] = [];
      let secured = false;

      const handleLine = (line: string, io: net.Socket): void => {
        const u = line.toUpperCase();
        if (inData) {
          if (line === '.') {
            inData = false;
            record.data.push(dataLines.join('\n'));
            dataLines = [];
            io.write('250 ok\r\n');
          } else dataLines.push(line);
          return;
        }
        if (u.startsWith('EHLO') || u.startsWith('HELO')) {
          io.write(secured ? '250-sink\r\n250 AUTH PLAIN\r\n' : '250-sink\r\n250-AUTH PLAIN\r\n250 STARTTLS\r\n');
        } else if (u.startsWith('STARTTLS')) {
          record.starttls += 1;
          io.write('220 go\r\n');
          setImmediate(() => {
            const t = new tls.TLSSocket(io, { isServer: true, cert, key });
            t.on('secure', () => {
              record.secured += 1;
              record.sniNames.push(typeof t.servername === 'string' ? t.servername : '(none)');
              const proto = t.getProtocol();
              if (proto) record.tlsProtocols.push(proto);
            });
            t.on('error', () => {
              record.tlsFailures += 1;
            });
            t.setEncoding('utf8');
            t.on('data', (d: string) => {
              buf += d;
              let i: number;
              while ((i = buf.indexOf('\r\n')) >= 0) {
                const l = buf.slice(0, i);
                buf = buf.slice(i + 2);
                handleLine(l, t);
              }
            });
          });
          secured = true; // post-upgrade EHLO responses (set before the wrap settles)
        } else if (u.startsWith('AUTH PLAIN')) {
          const payload = line.split(' ')[2] ?? '';
          let user = '?';
          let ok = false;
          try {
            const parts = Buffer.from(payload, 'base64').toString('utf8').split('\0');
            user = parts[1] ?? '?';
            ok = user === SMTP_USER && parts[2] === SMTP_PASS;
          } catch {
            ok = false;
          }
          if (ok) {
            record.authAccepted.push(user);
            io.write('235 ok\r\n');
          } else {
            record.authRejected += 1;
            io.write('535 auth failed\r\n');
          }
        } else if (u.startsWith('MAIL FROM')) {
          record.mailFrom.push(line);
          io.write('250 ok\r\n');
        } else if (u.startsWith('RCPT TO')) {
          record.rcptTo.push(line);
          io.write('250 ok\r\n');
        } else if (u.startsWith('DATA')) {
          io.write('354 go\r\n');
          inData = true;
        } else if (u.startsWith('QUIT')) {
          io.write('221 bye\r\n');
          io.end();
        } else {
          io.write('250 ok\r\n');
        }
      };

      sock.setEncoding('utf8');
      sock.on('data', (d: string) => {
        buf += d;
        let i: number;
        while ((i = buf.indexOf('\r\n')) >= 0) {
          const l = buf.slice(0, i);
          buf = buf.slice(i + 2);
          handleLine(l, sock);
        }
      });
      sock.on('error', () => {
        /* client aborts are recorded on the TLS layer */
      });
      sock.write('220 hanaso-tls-sink ESMTP ready\r\n');
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      resolve({
        record,
        port: (server.address() as net.AddressInfo).port,
        close: () => {
          server.close();
        },
      });
    });
  });
}

/** Deep snapshot of the wire record (arrays must not alias the live one). */
function snap(r: SinkRecord): SinkRecord {
  return JSON.parse(JSON.stringify(r)) as SinkRecord;
}

let sink: Sink;
let tmpDir: string;
let caCertPath: string;

/** Run the REAL product send path in a child process (tsx + startup env). */
function runSend(env: Record<string, string | undefined>): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const child = spawn(
      path.join('node_modules', '.bin', 'tsx'),
      [path.join('tests', 'fixtures', 'smtp-bridge-tls.runner.ts')],
      { cwd: process.cwd(), env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] },
    );
    let out = '';
    let err = '';
    const timer = setTimeout(() => {
      child.kill('SIGKILL');
      reject(new Error('runner timed out'));
    }, 45_000);
    child.stdout.on('data', (d: Buffer) => {
      out += d.toString();
    });
    child.stderr.on('data', (d: Buffer) => {
      err += d.toString();
    });
    child.on('error', (e) => {
      clearTimeout(timer);
      reject(e);
    });
    child.on('close', () => {
      clearTimeout(timer);
      const m = out.match(/RUNNER-RESULT (\{.*\})/);
      if (!m) {
        reject(
          new Error(`runner produced no verdict — stdout tail: ${out.slice(-300)} | stderr tail: ${err.slice(-300)}`),
        );
        return;
      }
      resolve(JSON.parse(m[1]!) as Record<string, unknown>);
    });
  });
}

beforeAll(async () => {
  const v = spawnSync('openssl', ['version'], { timeout: 10_000 });
  if (v.status !== 0)
    throw new Error('openssl is required for the SMTP bridge-TLS integration spec (test CA generation)');

  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'hanaso-smtp-tls-'));
  const caKey = path.join(tmpDir, 'ca-key.pem');
  caCertPath = path.join(tmpDir, 'ca-cert.pem');
  const srvKey = path.join(tmpDir, 'srv-key.pem');
  const srvCsr = path.join(tmpDir, 'srv.csr');
  const srvCert = path.join(tmpDir, 'srv-cert.pem');
  const sanCnf = path.join(tmpDir, 'san.cnf');
  writeFileSync(sanCnf, `subjectAltName=DNS:${SMTP_HOST}\n`);

  const run = (args: string[], desc: string): void => {
    const r = spawnSync('openssl', args, { timeout: 30_000 });
    if (r.status !== 0) throw new Error(`openssl ${desc} failed: ${(r.stderr ?? '').toString().slice(0, 300)}`);
  };
  run(
    [
      'req',
      '-x509',
      '-newkey',
      'rsa:2048',
      '-sha256',
      '-days',
      '2',
      '-nodes',
      '-keyout',
      caKey,
      '-out',
      caCertPath,
      '-subj',
      '/CN=hanaso-test-ca',
      '-addext',
      'basicConstraints=critical,CA:TRUE',
    ],
    'CA self-sign',
  );
  run(
    ['req', '-newkey', 'rsa:2048', '-nodes', '-keyout', srvKey, '-out', srvCsr, `-subj`, `/CN=${SMTP_HOST}`],
    'server CSR',
  );
  run(
    [
      'x509',
      '-req',
      '-in',
      srvCsr,
      '-CA',
      caCertPath,
      '-CAkey',
      caKey,
      '-days',
      '2',
      '-sha256',
      '-out',
      srvCert,
      '-extfile',
      sanCnf,
    ],
    'server sign with SAN',
  );

  sink = await startSink(readFileSync(srvCert, 'utf8'), readFileSync(srvKey, 'utf8'));
}, 120_000);

afterAll(() => {
  sink?.close();
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true });
});

describe('SMTP bridge TLS — the CP20 law, end-to-end through the REAL sendEmail()', () => {
  it('the bridge shape DELIVERS: TCP to SMTP_CONNECT_HOST, SNI + strict TLS on SMTP_HOST, message on the wire', async () => {
    const before = snap(sink.record);
    const result = await runSend({
      EMAIL_TRANSPORT: 'smtp',
      SMTP_HOST,
      SMTP_CONNECT_HOST: '127.0.0.1',
      SMTP_PORT: String(sink.port),
      SMTP_USER,
      SMTP_PASS,
      EMAIL_FROM,
      RUN_TO,
      RUN_SUBJECT: 'CP20 bridge deliver leg',
      NODE_EXTRA_CA_CERTS: caCertPath,
    });
    expect(result).toEqual({ ok: true });
    expect(sink.record.connections).toBeGreaterThan(before.connections);
    expect(sink.record.starttls).toBeGreaterThan(before.starttls);
    expect(sink.record.secured).toBeGreaterThan(before.secured);
    // the TLS identity is SMTP_HOST — never the connect IP
    expect(sink.record.sniNames.slice(before.sniNames.length)).toEqual([SMTP_HOST]);
    expect(sink.record.tlsProtocols.every((p) => p.startsWith('TLSv1.'))).toBe(true);
    // AUTH used the configured credentials
    expect(sink.record.authAccepted.slice(before.authAccepted.length)).toEqual([SMTP_USER]);
    // the envelope + the message really traveled the wire
    expect(sink.record.mailFrom.slice(before.mailFrom.length)[0]).toContain('no-reply@hanaso.test');
    expect(sink.record.rcptTo.slice(before.rcptTo.length)[0]).toContain(RUN_TO);
    const data = sink.record.data.slice(before.data.length)[0] ?? '';
    expect(data).toContain('CP20 bridge deliver leg');
  }, 60_000);

  it('the identity is VALIDATED, never bypassed: a name not on the certificate fails the send', async () => {
    const before = snap(sink.record);
    const result = await runSend({
      EMAIL_TRANSPORT: 'smtp',
      SMTP_HOST: WRONG_TLS_NAME, // NOT on the certificate SAN
      SMTP_CONNECT_HOST: '127.0.0.1',
      SMTP_PORT: String(sink.port),
      SMTP_USER,
      SMTP_PASS,
      EMAIL_FROM,
      RUN_TO,
      NODE_EXTRA_CA_CERTS: caCertPath,
    });
    expect(result).toEqual({ ok: false, reason: 'send_failed' });
    expect(sink.record.starttls).toBeGreaterThan(before.starttls); // the upgrade WAS attempted
    expect(sink.record.secured).toBe(before.secured); // ...and refused: no validated session
    expect(sink.record.data.length).toBe(before.data.length); // nothing delivered
  }, 60_000);

  it('SMTP_CONNECT_HOST unset → the previous behavior exactly: no hidden routing, no fake success', async () => {
    const before = snap(sink.record);
    const result = await runSend({
      EMAIL_TRANSPORT: 'smtp',
      SMTP_HOST, // unresolvable reserved TLD — no connect-host override
      SMTP_PORT: String(sink.port),
      SMTP_USER,
      SMTP_PASS,
      EMAIL_FROM,
      RUN_TO,
      NODE_EXTRA_CA_CERTS: caCertPath,
    });
    expect(result).toEqual({ ok: false, reason: 'send_failed' });
    expect(sink.record.connections).toBe(before.connections); // the sink never saw a connection
    expect(sink.record.data.length).toBe(before.data.length);
  }, 60_000);
});
