/**
 * account-security-push-email CP1 — the Web-Push activation laws.
 *
 * The production bug: the installed mobile PWA's «فعال‌سازی اعلان‌ها» tap
 * always ended in the ONE generic «فعال‌سازی ناموفق بود». The laws under
 * test (modules/push/activation.ts + the SW + the subscribe route):
 *  - THE GESTURE LAW — with a preloaded VAPID key the tap path performs
 *    ZERO network fetches before subscribe() (the iOS transient-activation
 *    killer is gone);
 *  - THE ORDER LAW — support → install-gate → offline → permission → SW →
 *    subscription → save, each with its honest early exit;
 *  - THE HONEST-STATE LAW — a granted permission alone NEVER yields ok
 *    (only a SAVED subscription does);
 *  - THE MESSAGE LAW — every failure kind has its own Persian sentence;
 *  - the SW renews a rotated subscription (pushsubscriptionchange) and
 *    re-POSTs it with replacesEndpoint;
 *  - the subscribe route binds subscriptions to the right user (a foreign
 *    endpoint without its keys is refused) and only accepts known push
 *    services (SSRF allowlist).
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import {
  activatePush,
  classifySubscribeError,
  detectPushPlatform,
  isIOS,
  type ActivationDeps,
  type PushPlatform,
  urlBase64ToUint8Array,
} from '@/modules/push/activation';
import { PUSH_FAILURE_MESSAGE } from '@/app/settings/notification-setting';
import { fa } from '@/messages/fa';
import { isAllowedPushEndpoint } from '@/modules/dashboard/push';

const SW = readFileSync('public/sw.js', 'utf8');
const SUBSCRIBE_ROUTE = readFileSync('src/app/api/push/subscribe/route.ts', 'utf8');

/* ---------------------------------------------------------------- platform */

const FULL_PLATFORM: PushPlatform = {
  serviceWorker: true,
  pushManager: true,
  notificationApi: true,
  pushSupported: true,
  ios: false,
  standalone: true,
  online: true,
};

describe('CP1 — platform detection', () => {
  it('isIOS: iPhone/iPad UA, the iPadOS Macintosh masquerade — not desktop/Android', () => {
    expect(isIOS({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X)' })).toBe(true);
    expect(isIOS({ userAgent: 'Mozilla/5.0 (iPad; CPU OS 16_4 like Mac OS X)' })).toBe(true);
    /* iPadOS 13+ pretends to be a Mac — but a real Mac has no touch points */
    expect(isIOS({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', maxTouchPoints: 5 })).toBe(true);
    expect(isIOS({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', maxTouchPoints: 0 })).toBe(false);
    expect(isIOS({ userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8)' })).toBe(false);
    expect(isIOS(undefined)).toBe(false);
  });

  it('detectPushPlatform: the honest floor — SW + PushManager + Notification API', () => {
    const ok = detectPushPlatform({
      navigator: { userAgent: 'android', onLine: true, serviceWorker: {} },
      window: { PushManager: Object },
      Notification: Object,
      matchMediaStandalone: false,
    });
    expect(ok.pushSupported).toBe(true);
    expect(ok.ios).toBe(false);

    const noPushApi = detectPushPlatform({ navigator: { serviceWorker: {} }, window: {}, Notification: Object });
    expect(noPushApi.pushSupported).toBe(false); // no PushManager → unsupported
    const noNotifApi = detectPushPlatform({ navigator: { serviceWorker: {} }, window: { PushManager: Object } });
    expect(noNotifApi.pushSupported).toBe(false); // no Notification → unsupported

    const offline = detectPushPlatform({
      navigator: { userAgent: 'x', onLine: false, serviceWorker: {} },
      window: { PushManager: Object },
      Notification: Object,
    });
    expect(offline.online).toBe(false);

    const standalone = detectPushPlatform({
      navigator: { userAgent: 'iphone', standalone: true, serviceWorker: {} },
      window: { PushManager: Object },
      Notification: Object,
    });
    expect(standalone.ios).toBe(true);
    expect(standalone.standalone).toBe(true);
  });
});

/* ---------------------------------------------------------------- classify */

describe('CP1 — subscribe error classification', () => {
  it('maps every DOMException shape to its honest kind', () => {
    expect(classifySubscribeError({ name: 'NotAllowedError' })).toBe('subscribe-refused');
    expect(classifySubscribeError({ name: 'AbortError' })).toBe('temporary');
    expect(classifySubscribeError({ name: 'InvalidStateError' })).toBe('temporary');
    expect(classifySubscribeError(new TypeError('fetch failed'))).toBe('offline');
    expect(classifySubscribeError(new Error('mystery'))).toBe('temporary');
    expect(classifySubscribeError(undefined)).toBe('temporary');
  });

  it('urlBase64ToUint8Array decodes a VAPID key (base64url, unpadded)', () => {
    const key = 'BWZocHF2';
    const bytes = urlBase64ToUint8Array(key);
    expect(bytes instanceof Uint8Array).toBe(true);
    expect(bytes.length).toBe(6);
  });
});

/* ---------------------------------------------------------------- the flow */

type Rec = string[];

function makeDeps(
  overrides: Partial<ActivationDeps> & { platform?: PushPlatform } = {},
): {
  deps: ActivationDeps;
  calls: Rec;
} {
  const calls: Rec = [];
  const deps: ActivationDeps = {
    platform: overrides.platform ?? FULL_PLATFORM,
    currentPermission: () => 'default',
    /* NOTE: these must be VALID base64url — the engine decodes the key into
     * an applicationServerKey BEFORE subscribe (a fake like 'PRELOADED_KEY'
     * with 13 data chars is not decodable and would masquerade as a
     * 'temporary' failure). 8 data chars → 6 bytes; 10 → 7 bytes. */
    vapidKey: 'AAAAAAAA',
    fetchVapidKey: async () => {
      calls.push('fetchVapidKey');
      return 'BBBBBBBBBB';
    },
    registerServiceWorker: async () => {
      calls.push('register');
      return { pushManager: {} };
    },
    requestPermission: async () => {
      calls.push('requestPermission');
      return 'granted';
    },
    subscribe: async (registration, key) => {
      calls.push(`subscribe:${(registration as { id?: string }).id ?? 'reg'}:${key.length}`);
      return { endpoint: 'https://fcm.googleapis.com/fcm/send/abc', keys: { p256dh: 'k', auth: 'a' } };
    },
    saveSubscription: async (sub) => {
      calls.push(`save:${sub.endpoint}`);
      return { ok: true, status: 200 };
    },
    ...overrides,
  };
  return { deps, calls };
}

describe('CP1 — activatePush: the order law + the gesture law', () => {
  it('happy path: permission → SW → subscribe(PRELOADED key) → save; NO network before subscribe', async () => {
    const { deps, calls } = makeDeps();
    const outcome = await activatePush(deps);
    expect(outcome).toEqual({ ok: true });
    /* THE GESTURE LAW — the key was preloaded, so the tap path NEVER fetched */
    expect(calls).toEqual([
      'requestPermission',
      'register',
      'subscribe:reg:6', // 'AAAAAAAA' decodes to 6 bytes
      'save:https://fcm.googleapis.com/fcm/send/abc',
    ]);
    expect(calls).not.toContain('fetchVapidKey');
  });

  it('unsupported platform exits before ANY prompt', async () => {
    const { deps, calls } = makeDeps({ platform: { ...FULL_PLATFORM, pushSupported: false } });
    expect(await activatePush(deps)).toEqual({ ok: false, failure: 'unsupported' });
    expect(calls).toEqual([]);
  });

  it('iOS without the installed PWA is gated BEFORE any prompt (install-required)', async () => {
    const { deps, calls } = makeDeps({ platform: { ...FULL_PLATFORM, ios: true, standalone: false } });
    expect(await activatePush(deps)).toEqual({ ok: false, failure: 'install-required' });
    expect(calls).toEqual([]);
  });

  it('offline exits before the prompt', async () => {
    const { deps, calls } = makeDeps({ platform: { ...FULL_PLATFORM, online: false } });
    expect(await activatePush(deps)).toEqual({ ok: false, failure: 'offline' });
    expect(calls).toEqual([]);
  });

  it('a pre-denied permission is a SETTINGS block — the prompt is never fired', async () => {
    const { deps, calls } = makeDeps({ currentPermission: () => 'denied' });
    expect(await activatePush(deps)).toEqual({ ok: false, failure: 'permission-blocked' });
    expect(calls).toEqual([]);
  });

  it('a rejected prompt is the user\'s own «نه» — permission-denied', async () => {
    const { deps } = makeDeps({ requestPermission: async () => 'denied' });
    expect(await activatePush(deps)).toEqual({ ok: false, failure: 'permission-denied' });
  });

  it('granted permission + missing key → vapid-unavailable (and NOT enabled)', async () => {
    const { deps } = makeDeps({ vapidKey: null, fetchVapidKey: async () => null });
    const outcome = await activatePush(deps);
    expect(outcome).toEqual({ ok: false, failure: 'vapid-unavailable', permissionGranted: true });
  });

  it('subscribe NotAllowedError → subscribe-refused (granted permission is kept honest)', async () => {
    const { deps } = makeDeps({
      subscribe: () => Promise.reject(Object.assign(new Error('no'), { name: 'NotAllowedError' })),
    });
    expect(await activatePush(deps)).toEqual({ ok: false, failure: 'subscribe-refused', permissionGranted: true });
  });

  it('save 401 → account-unavailable; save 500 → save-failed; save throw → offline', async () => {
    const a = makeDeps({ saveSubscription: async () => ({ ok: false, status: 401 }) });
    expect(await activatePush(a.deps)).toEqual({ ok: false, failure: 'account-unavailable', permissionGranted: true });
    const b = makeDeps({ saveSubscription: async () => ({ ok: false, status: 500 }) });
    expect(await activatePush(b.deps)).toEqual({ ok: false, failure: 'save-failed', permissionGranted: true });
    const c = makeDeps({ saveSubscription: () => Promise.reject(new TypeError('dead network')) });
    expect(await activatePush(c.deps)).toEqual({ ok: false, failure: 'offline', permissionGranted: true });
  });

  it('THE HONEST-STATE LAW — granted permission + failed save NEVER yields ok', async () => {
    const { deps } = makeDeps({ saveSubscription: async () => ({ ok: false, status: 503 }) });
    const outcome = await activatePush(deps);
    expect(outcome.ok).toBe(false);
    expect(outcome.permissionGranted).toBe(true);
  });

  it('the cold-race fallback: a missing preload fetches the key inside the tap path', async () => {
    const { deps, calls } = makeDeps({ vapidKey: null });
    expect(await activatePush(deps)).toEqual({ ok: true });
    expect(calls).toContain('fetchVapidKey');
    expect(calls.filter((c) => c.startsWith('subscribe:'))[0]).toBe('subscribe:reg:7'); // 'BBBBBBBBBB' → 7 bytes
  });
});

/* --------------------------------------------------------------- the message */

describe('CP1 — THE MESSAGE LAW: one human Persian sentence per failure kind', () => {
  it('every PushFailureKind maps to its OWN human Persian sentence (the required list)', () => {
    const kinds: Array<keyof typeof PUSH_FAILURE_MESSAGE> = [
      'unsupported',
      'install-required',
      'permission-denied',
      'permission-blocked',
      'offline',
      'vapid-unavailable',
      'subscribe-refused',
      'account-unavailable',
      'save-failed',
      'temporary',
    ];
    const messages = kinds.map((k) => PUSH_FAILURE_MESSAGE[k]);
    for (const m of messages) {
      expect(typeof m).toBe('string');
      expect(m.length).toBeGreaterThan(10);
      /* never internals in user messages */
      expect(m).not.toMatch(/stack|Error:|\w+\.\w+\(/);
    }
    /* the user's required list — each scenario its own sentence */
    expect(PUSH_FAILURE_MESSAGE['unsupported']).toBe(fa.settings.notifUnsupported);
    expect(PUSH_FAILURE_MESSAGE['install-required']).toBe(fa.settings.notifInstallRequired);
    expect(PUSH_FAILURE_MESSAGE['permission-denied']).toBe(fa.settings.notifPermRejected);
    expect(PUSH_FAILURE_MESSAGE['permission-blocked']).toBe(fa.settings.notifPermBlocked);
    expect(PUSH_FAILURE_MESSAGE['offline']).toBe(fa.settings.notifOffline);
    expect(PUSH_FAILURE_MESSAGE['account-unavailable']).toBe(fa.settings.notifAccount);
    expect(PUSH_FAILURE_MESSAGE['subscribe-refused']).toBe(fa.settings.notifSubscribeRefused);
    /* the three transient server-side kinds honestly share the retry sentence */
    expect(PUSH_FAILURE_MESSAGE['vapid-unavailable']).toBe(fa.settings.notifTemporary);
    expect(PUSH_FAILURE_MESSAGE['save-failed']).toBe(fa.settings.notifTemporary);
    expect(PUSH_FAILURE_MESSAGE['temporary']).toBe(fa.settings.notifTemporary);
    /* 8 distinct sentences across the 10 kinds — nothing generic, nothing internal */
    expect(new Set(messages).size).toBeGreaterThanOrEqual(8);
    expect(fa.settings.notifEnabledOk).toBe('اعلان‌ها فعال شدند.');
  });

  it('the old ONE generic message is no longer the only answer', () => {
    expect(Object.keys(PUSH_FAILURE_MESSAGE).length).toBeGreaterThan(5);
  });
});

/* --------------------------------------------------------------------- the SW */

describe('CP1 — the SW renews rotated subscriptions', () => {
  it('pushsubscriptionchange exists and re-POSTs with replacesEndpoint', () => {
    expect(SW).toContain("self.addEventListener('pushsubscriptionchange'");
    expect(SW).toContain("replacesEndpoint: oldEndpoint");
    expect(SW).toContain("'/api/push/subscribe'");
    expect(SW).toContain("const VERSION = 'hanaso-pwa-v14'");
  });
});

/* ------------------------------------------------------------- the endpoint */

describe('CP2 (early) — the endpoint allowlist (SSRF)', () => {
  it('accepts only known push services over https', () => {
    expect(isAllowedPushEndpoint('https://fcm.googleapis.com/fcm/send/xyz')).toBe(true);
    expect(isAllowedPushEndpoint('https://updates.push.services.mozilla.com/wpush/v1/xyz')).toBe(true);
    expect(isAllowedPushEndpoint('https://web.push.apple.com/v1/push/xyz')).toBe(true);
  });

  it('rejects http, arbitrary hosts, private IPs, ports and userinfo', () => {
    expect(isAllowedPushEndpoint('http://fcm.googleapis.com/fcm/send/xyz')).toBe(false);
    expect(isAllowedPushEndpoint('https://evil.example.com/push')).toBe(false);
    expect(isAllowedPushEndpoint('https://10.0.0.5/push')).toBe(false);
    expect(isAllowedPushEndpoint('https://192.168.1.10:8080/push')).toBe(false);
    expect(isAllowedPushEndpoint('https://user:pass@fcm.googleapis.com/fcm/send/x')).toBe(false);
    expect(isAllowedPushEndpoint('https://fcm.googleapis.com:8443/fcm/send/x')).toBe(false);
    expect(isAllowedPushEndpoint('not a url')).toBe(false);
    expect(isAllowedPushEndpoint('https://localhost/push')).toBe(false);
  });

  it('the subscribe route enforces ownership + the allowlist', () => {
    expect(SUBSCRIBE_ROUTE).toContain('isAllowedPushEndpoint');
    expect(SUBSCRIBE_ROUTE).toContain('getSubscriptionByEndpoint');
    expect(SUBSCRIBE_ROUTE).toContain('push/subscription_conflict');
    expect(SUBSCRIBE_ROUTE).toContain('replacesEndpoint');
  });
});
