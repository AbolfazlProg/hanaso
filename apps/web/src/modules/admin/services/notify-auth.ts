/**
 * HANASO — OWNER ADMIN PANEL email/notification/auth read model (2026-12-27).
 *
 * «مرکز ایمیل، اعلان و احراز هویت» — status surfaces only:
 *  - SMTP/Resend: the transport decision + configuration state (MISSING
 *    VARIABLE NAMES ONLY — never values, never credentials);
 *  - OTP: issued/consumed/expired counts (bodies are scrypt hashes and are
 *    never selected);
 *  - Google OAuth: configured state + linked identities;
 *  - Web-Push: subscriptions + per-service-host distribution (host names
 *    only — the SSRF allowlist's public push services) + reminder sends;
 *  - security: the rate-limit ledger's bucket families (7d) — the visible
 *    footprint of brute-force attempts.
 */


import { getDbClient } from '@/db/client';
import { emailTransportInfo } from '@/modules/auth/email';
import { googleConfigured } from '@/modules/auth/google';

export interface NotifyAuthCenter {
  email: { kind: string; configured: boolean; missingVars: string[] };
  google: { configured: boolean; linkedIdentities: number };
  otp: {
    issued7d: number;
    consumed7d: number;
    exhausted7d: number; // attempts maxed out
  };
  push: {
    subscriptions: number;
    learners: number;
    reminderSends7d: number;
    byHost: Array<{ host: string; count: number }>;
  };
  security: {
    rateEvents7d: number;
    topBuckets: Array<{ bucket: string; count: number }>;
    openSupportReports: number;
  };
}

export async function notifyAuthCenter(): Promise<NotifyAuthCenter> {
  const { pool } = getDbClient();

  const otp = await pool.query<{ issued: string; consumed: string; exhausted: string }>(`
    select
      count(*) as issued,
      count(*) filter (where consumed_at is not null) as consumed,
      count(*) filter (where consumed_at is null and attempts >= 5) as exhausted
    from app.otp_codes
    where created_at >= now() - interval '7 days'
  `);

  const google = await pool.query<{ linked: string }>(
    `select count(*) as linked from app.auth_identities where provider = 'google' and disabled_at is null`,
  );

  const push = await pool.query<{ subs: string; learners: string }>(`
    select count(*) as subs, count(distinct user_id) as learners from app.push_subscriptions
  `);

  const hosts = await pool.query<{ host: string; cnt: string }>(`
    select
      case
        when endpoint like '%fcm.googleapis.com%' then 'fcm.googleapis.com'
        when endpoint like '%push.services.mozilla.com%' then 'push.services.mozilla.com'
        when endpoint like '%web.push.apple.com%' then 'web.push.apple.com'
        else split_part(split_part(endpoint, '//', 2), '/', 1)
      end as host,
      count(*) as cnt
    from app.push_subscriptions
    group by 1 order by cnt desc limit 8
  `);

  const reminders = await pool.query<{ sends: string }>(
    `select count(*) as sends from app.reminder_log where sent_at >= now() - interval '7 days'`,
  );

  const rate = await pool.query<{ bucket: string; cnt: string }>(`
    select split_part(bucket, ':', 1) || ':' || split_part(bucket, ':', 2) as bucket, count(*) as cnt
    from app.auth_rate_events
    where created_at >= now() - interval '7 days'
    group by 1 order by cnt desc limit 8
  `);

  const rateTotal = await pool.query<{ total: string }>(
    `select count(*) as total from app.auth_rate_events where created_at >= now() - interval '7 days'`,
  );

  const openReports = await pool.query<{ open: string }>(
    `select count(*) as open from app.support_reports where status = 'open'`,
  );

  const info = emailTransportInfo();

  return {
    email: { kind: info.kind, configured: info.configured, missingVars: [...info.missing] },
    google: { configured: googleConfigured(), linkedIdentities: Number(google.rows[0]?.linked ?? 0) },
    otp: {
      issued7d: Number(otp.rows[0]?.issued ?? 0),
      consumed7d: Number(otp.rows[0]?.consumed ?? 0),
      exhausted7d: Number(otp.rows[0]?.exhausted ?? 0),
    },
    push: {
      subscriptions: Number(push.rows[0]?.subs ?? 0),
      learners: Number(push.rows[0]?.learners ?? 0),
      reminderSends7d: Number(reminders.rows[0]?.sends ?? 0),
      byHost: hosts.rows.map((h) => ({ host: h.host, count: Number(h.cnt) })),
    },
    security: {
      rateEvents7d: Number(rateTotal.rows[0]?.total ?? 0),
      topBuckets: rate.rows.map((r) => ({ bucket: r.bucket, count: Number(r.cnt) })),
      openSupportReports: Number(openReports.rows[0]?.open ?? 0),
    },
  };
}

