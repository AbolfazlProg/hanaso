/**
 * HANASO — POST/DELETE /api/push/subscribe (HOME-DASHBOARD CP-2;
 * account-security-push-email CP1/CP2 hardening).
 *
 * The learner's Web-Push subscription lifecycle:
 *  - POST saves/upserts the browser subscription (endpoint UNIQUE — the
 *    same browser never duplicates; a key rotation updates the row);
 *  - DELETE removes it — the CANCEL law: after this no reminder can reach
 *    that browser (the settings UI's «خاموش‌کردن اعلان‌ها»).
 *
 * CP1 (subscription/user binding — the audit's item «اتصال Subscription به
 * User صحیح»): an endpoint that already belongs to ANOTHER user may only be
 * rebound when the cryptographic keys match (the same physical browser
 * logging into another account on a shared device). A foreign endpoint
 * without its keys is a subscription-theft attempt → 403, never a silent
 * rebind that would redirect another user's reminders.
 *
 * CP2 (SSRF — the endpoint is user input, never trusted): the URL must be
 * https and its host must be a KNOWN push service (Chrome/FCM, Firefox,
 * Apple, Samsung, Edge/Chromium embedders); `PUSH_EXTRA_ENDPOINT_HOSTS`
 * extends the allowlist for future services without a release. The
 * endpoint is the only URL the server ever POSTs a push to — a user
 * cannot aim the server at arbitrary targets.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { jsonEnvelope, readJson, requireLearner, validationFailed } from '@/lib/api/guard';
import { RATE_BUCKETS, recordRateEvent, tooManyEvents } from '@/modules/auth/rate-limit';
import { isAllowedPushEndpoint, PgDashboardPushStore } from '@/modules/dashboard/push';

export const dynamic = 'force-dynamic';

const subscribeSchema = z.object({
  endpoint: z.string().url().max(2048),
  keys: z.object({
    p256dh: z.string().min(1).max(512),
    auth: z.string().min(1).max(512),
  }),
  /** CP1 — the dead endpoint this subscription replaces (the SW's
   * pushsubscriptionchange renewal sends it so the stale row dies in the
   * same write instead of waiting for a 404-prune). */
  replacesEndpoint: z.string().url().max(2048).optional(),
});

export async function POST(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  /* CP2 — subscribe spam is DB-write abuse: 30 / hour per user. The honest
   * learner (one browser, a re-subscribe after renewal) never touches it. */
  const subscribeBucket = `${RATE_BUCKETS.pushSubscribeUser}:${guard.userId}`;
  if (await tooManyEvents(subscribeBucket, 3_600_000, 30)) {
    return jsonEnvelope(
      {
        ok: false,
        error: {
          code: 'push/subscribe_rate_limited',
          message: 'به دلیل درخواست‌های زیاد، کمی صبر کن و دوباره تلاش کن.',
        } as never,
      },
      429,
    );
  }
  await recordRateEvent(subscribeBucket);

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = subscribeSchema.safeParse(body.body);
  if (!parsed.success) return validationFailed('push-subscribe', parsed.error.flatten());

  /* CP2 — the endpoint is user input: only https + known push services. */
  if (!isAllowedPushEndpoint(parsed.data.endpoint)) {
    return jsonEnvelope(
      {
        ok: false,
        error: { code: 'push/endpoint_rejected', message: 'نشانی اعلان این دستگاه معتبر نیست.' } as never,
      },
      400,
    );
  }

  try {
    const store = new PgDashboardPushStore();

    /* CP1 — ownership before any rebind. */
    const existing = await store.getSubscriptionByEndpoint(parsed.data.endpoint);
    if (existing && existing.userId !== guard.userId) {
      const sameBrowser = existing.p256dh === parsed.data.keys.p256dh && existing.auth === parsed.data.keys.auth;
      if (!sameBrowser) {
        /* a foreign endpoint WITHOUT its keys — a theft attempt, refused */
        return jsonEnvelope(
          {
            ok: false,
            error: { code: 'push/subscription_conflict', message: 'ثبت اعلان ناموفق بود.' } as never,
          },
          403,
        );
      }
      /* the same physical browser on a shared device — an honest rebind */
    }

    /* CP1 — the renewal's old endpoint dies now (scoped to THIS user) */
    if (parsed.data.replacesEndpoint && parsed.data.replacesEndpoint !== parsed.data.endpoint) {
      await store.removeSubscription(guard.userId, parsed.data.replacesEndpoint);
    }

    await store.saveSubscription(
      guard.userId,
      { endpoint: parsed.data.endpoint, p256dh: parsed.data.keys.p256dh, auth: parsed.data.keys.auth },
      req.headers.get('user-agent'),
      new Date(),
    );
    return jsonEnvelope({ ok: true, data: { saved: true } }, 200);
  } catch (err) {
    console.error('[dashboard/push] subscribe failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'push/subscribe_failed', message: 'ثبت اعلان ناموفق بود.' } } as never,
      500,
    );
  }
}

export async function DELETE(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const body = await readJson(req);
  if (!body.ok) return body.response;

  const parsed = z.object({ endpoint: z.string().url().max(2048) }).safeParse(body.body);
  if (!parsed.success) return validationFailed('push-unsubscribe', parsed.error.flatten());

  try {
    const store = new PgDashboardPushStore();
    const removed = await store.removeSubscription(guard.userId, parsed.data.endpoint);
    return jsonEnvelope({ ok: true, data: { removed } }, 200);
  } catch (err) {
    console.error('[dashboard/push] unsubscribe failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'push/unsubscribe_failed', message: 'لغو اعلان ناموفق بود.' } } as never,
      500,
    );
  }
}
