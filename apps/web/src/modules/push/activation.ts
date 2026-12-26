/**
 * HANASO — WEB-PUSH ACTIVATION ENGINE (account-security-push-email CP1,
 * 2026-12-26) — client.
 *
 * The production bug this module exists for: on an INSTALLED mobile PWA the
 * «فعال‌سازی اعلان‌ها» tap ended in «فعال‌سازی ناموفق بود» — one generic
 * message for every failure, and an activation flow that could not survive
 * iOS. The laws this engine enforces (owner order, CP1):
 *
 *  1. THE GESTURE LAW — `pushManager.subscribe()` must run inside the same
 *     user gesture as the tap. The old flow had a real network round-trip
 *     (`fetch /api/push/vapid`) BETWEEN the tap and subscribe; on iOS the
 *     transient activation dies during that await and subscribe rejects
 *     with NotAllowedError. The VAPID public key is therefore PRELOADED on
 *     mount (before any tap) so the tap path is:
 *       requestPermission → register (local browser API) → subscribe
 *     with ZERO network in between.
 *  2. THE ORDER LAW — support check → install requirement (iOS) → offline
 *     → permission → SW → subscription → server save → UI truth.
 *  3. THE HONEST-STATE LAW — a granted permission alone NEVER renders the
 *     enabled state; only a saved subscription does (the user's explicit
 *     order: «صرف دریافت مجوز Notification به معنای فعال شدن Push نیست»).
 *  4. THE MESSAGE LAW — every failure kind maps to ONE simple Persian
 *     sentence a human can act on; never internals, never stack traces.
 *
 * The module is dependency-injected (ActivationDeps) so the ordered flow is
 * unit-testable without a browser.
 */

/* --------------------------------------------------------------- platform */

export interface PushPlatform {
  serviceWorker: boolean;
  pushManager: boolean;
  notificationApi: boolean;
  /** the three above together — the honest floor for Web-Push */
  pushSupported: boolean;
  /** iOS/iPadOS: Web-Push exists ONLY inside the installed standalone PWA */
  ios: boolean;
  standalone: boolean;
  online: boolean;
}

export interface PushPlatformInput {
  navigator?: {
    userAgent?: string;
    standalone?: boolean;
    onLine?: boolean;
    serviceWorker?: unknown;
    maxTouchPoints?: number;
  };
  window?: { PushManager?: unknown };
  Notification?: unknown;
  matchMediaStandalone?: boolean;
}

/** iOS detection — including the iPadOS 13+ UA masquerade (MacIntel + touch). */
export function isIOS(nav: { userAgent?: string; maxTouchPoints?: number } | undefined): boolean {
  if (!nav?.userAgent) return false;
  const ua = nav.userAgent;
  if (/iphone|ipod|ipad/i.test(ua)) return true;
  /* iPadOS desktop-mode: UA says Macintosh, but a Mac has no touch screen */
  if (/macintosh/i.test(ua) && (nav.maxTouchPoints ?? 0) > 1) return true;
  return false;
}

export function detectPushPlatform(input: PushPlatformInput = {}): PushPlatform {
  const nav = input.navigator;
  const serviceWorker = typeof nav?.serviceWorker === 'object' && nav.serviceWorker !== null;
  const pushManager = typeof input.window?.PushManager === 'function';
  const notificationApi = typeof input.Notification !== 'undefined';
  return {
    serviceWorker,
    pushManager,
    notificationApi,
    pushSupported: serviceWorker && pushManager && notificationApi,
    ios: isIOS(nav),
    standalone: Boolean(nav?.standalone) || Boolean(input.matchMediaStandalone),
    online: nav?.onLine !== false,
  };
}

/* ---------------------------------------------------------------- failure */

export type PushFailureKind =
  /** the browser/OS cannot do Web-Push at all */
  | 'unsupported'
  /** this platform (iOS) only allows push inside the installed PWA */
  | 'install-required'
  /** the user rejected the permission prompt */
  | 'permission-denied'
  /** permission is denied at the BROWSER-SETTINGS level (no prompt possible) */
  | 'permission-blocked'
  /** no network */
  | 'offline'
  /** the server could not serve the VAPID public key */
  | 'vapid-unavailable'
  /** the browser refused subscribe() despite granted permission (gesture lost / policy) */
  | 'subscribe-refused'
  /** the device is ONLINE but the browser's PUSH SERVICE (FCM) was unreachable —
   * the real Iranian-network case: general internet works, the push endpoint
   * does not answer without a VPN. The honest message names the connection. */
  | 'push-service-unreachable'
  /** saving the subscription failed for account reasons (session gone) */
  | 'account-unavailable'
  /** saving failed server-side */
  | 'save-failed'
  /** anything else — temporary, retryable */
  | 'temporary';

export interface ActivationOutcome {
  ok: boolean;
  failure?: PushFailureKind;
  /** the permission prompt WAS answered (granted) — for the UI's honest state */
  permissionGranted?: boolean;
  /** PROD-BUGS CP2 — THE ERROR-ID LAW: a short, safe, random correlation id
   * minted for every FAILURE (never on success; carries no user data —
   * just enough for the owner to match a user's screenshot to the logs). */
  errorId?: string;
}

/* ------------------------------------------------------------- the engine */

/** base64url → Uint8Array (the applicationServerKey format the API needs). */
export function urlBase64ToUint8Array(base64: string): Uint8Array {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4);
  const b64 = (base64 + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

export interface PushSubscriptionLike {
  endpoint: string;
  keys?: { p256dh?: string; auth?: string };
  /** the key this subscription was BOUND to — present on Chrome/Safari;
   * the reuse law needs it to know whether to REUSE or ROTATE. */
  applicationServerKey?: ArrayBuffer | Uint8Array | null;
  /** the browser's own unsubscribe (used by the ROTATE half of the law) */
  unsubscribe?(): Promise<boolean>;
  toJSON?(): { endpoint?: string; keys?: { p256dh?: string; auth?: string } };
}

export interface ActivationDeps {
  platform: PushPlatform;
  /** the permission BEFORE the prompt — 'denied' here means browser-settings-blocked */
  currentPermission(): 'default' | 'granted' | 'denied' | 'unsupported';
  /** the PRELOADED VAPID key (null → must fetch inside the tap path — slower) */
  vapidKey: string | null;
  fetchVapidKey(): Promise<string | null>;
  registerServiceWorker(): Promise<unknown>;
  requestPermission(): Promise<'default' | 'granted' | 'denied'>;
  /** the browser's existing subscription for THIS registration (null = none) */
  getSubscription(registration: unknown): Promise<PushSubscriptionLike | null>;
  /** drop an existing subscription (the ROTATE half of the reuse law) */
  unsubscribe(subscription: PushSubscriptionLike): Promise<boolean>;
  subscribe(registration: unknown, applicationServerKey: Uint8Array): Promise<PushSubscriptionLike>;
  saveSubscription(subscription: PushSubscriptionLike): Promise<{ ok: boolean; status: number }>;
}

/** Map a subscribe() DOMException to an honest failure kind. */
export function classifySubscribeError(
  err: unknown,
  ctx: { online?: boolean } = {},
): PushFailureKind {
  const name = (err as { name?: string })?.name ?? '';
  if (name === 'NotAllowedError') return 'subscribe-refused';
  if (name === 'AbortError') return 'temporary'; // gesture lost mid-flow
  if (name === 'InvalidStateError' || name === 'InvalidCharacterError') return 'temporary';
  if (err instanceof TypeError) {
    /* fetch-level network failure INSIDE subscribe: the device itself is
     * online (step 3 already answered 'offline' for a truly offline
     * device), so this is the PUSH SERVICE being unreachable — the real
     * Iranian-network case (FCM often needs a VPN). */
    return ctx.online === false ? 'offline' : 'push-service-unreachable';
  }
  return 'temporary';
}

/** THE ERROR-ID LAW — a short, safe, random correlation id (HP-XXXXXX).
 * Random only (never derived from user data); rendered next to the Persian
 * message so a screenshot maps 1:1 onto the owner's logs. */
export function mintPushErrorId(random: () => number = Math.random): string {
  const hex = '0123456789abcdef';
  let out = '';
  for (let i = 0; i < 6; i += 1) out += hex[Math.floor(random() * 16) % 16];
  return `HP-${out}`;
}

/** Same key? Raw-byte compare of the subscription's bound
 * applicationServerKey against the LIVE VAPID key (missing → false → rotate). */
export function isSameApplicationServerKey(subscription: PushSubscriptionLike, liveKey: Uint8Array): boolean {
  const bound = subscription.applicationServerKey;
  if (!bound) return false;
  const bytes = bound instanceof Uint8Array ? bound : new Uint8Array(bound);
  if (bytes.length !== liveKey.length) return false;
  for (let i = 0; i < bytes.length; i += 1) if (bytes[i] !== liveKey[i]) return false;
  return true;
}

/**
 * The ordered activation (THE ORDER LAW). Never throws — every failure is an
 * honest outcome. iOS install-gating and the offline pre-check run BEFORE
 * any prompt; the permission prompt runs only behind the tap; subscribe
 * uses the PRELOADED key (zero network between gesture and subscribe).
 */
export async function activatePush(deps: ActivationDeps): Promise<ActivationOutcome> {
  const p = deps.platform;

  /* 1 — support floor: SW + PushManager + Notification API */
  if (!p.pushSupported) return { ok: false, failure: 'unsupported', errorId: mintPushErrorId() };

  /* 2 — platform install requirement (iOS: push lives ONLY in the installed PWA) */
  if (p.ios && !p.standalone) return { ok: false, failure: 'install-required', errorId: mintPushErrorId() };

  /* 3 — offline before any prompt (an offline prompt is a dead end) */
  if (!p.online) return { ok: false, failure: 'offline', errorId: mintPushErrorId() };

  /* 4 — permission: a pre-denied permission is a SETTINGS block (the prompt
   *     cannot appear); only 'default' can honestly prompt now. */
  const before = deps.currentPermission();
  if (before === 'denied') return { ok: false, failure: 'permission-blocked', errorId: mintPushErrorId() };
  if (before === 'unsupported') return { ok: false, failure: 'unsupported', errorId: mintPushErrorId() };

  const perm = before === 'granted' ? 'granted' : await deps.requestPermission();
  if (perm !== 'granted') {
    /* 'denied' after a real prompt = the user rejected it here and now */
    return { ok: false, failure: 'permission-denied', errorId: mintPushErrorId() };
  }
  const granted = true;

  /* 5 — the service worker (registration is a local browser call, not network) */
  let registration: unknown;
  try {
    registration = await deps.registerServiceWorker();
  } catch {
    return { ok: false, failure: 'temporary', permissionGranted: granted, errorId: mintPushErrorId() };
  }

  /* 6 — the VAPID key: preloaded in the normal path (THE GESTURE LAW). The
   *     fetch fallback exists only for the cold race on first render. */
  let key = deps.vapidKey;
  if (!key) {
    try {
      key = await deps.fetchVapidKey();
    } catch {
      key = null;
    }
  }
  if (!key) return { ok: false, failure: 'vapid-unavailable', permissionGranted: granted, errorId: mintPushErrorId() };

  const liveKey = urlBase64ToUint8Array(key);

  /* 7 — THE EXISTING-SUBSCRIPTION LAW (PROD-BUGS CP2): reuse > rotate > subscribe.
   *     A browser that EVER subscribed with a DIFFERENT key makes subscribe()
   *     reject with InvalidStateError — the pre-fix flow never checked
   *     getSubscription() first, so this exact case rendered as the owner's
   *     live symptom «موقتاً با مشکل مواجه شد».
   *     - bound to the LIVE key → REUSE it as-is (zero push-service network —
   *       also the kindest path on Iranian networks);
   *     - bound to another key (or the key is unreadable) → unsubscribe()
   *       ONCE, then subscribe fresh with the live key;
   *     - subscribe still hits InvalidStateError (rotation race) → unsubscribe
   *       once more and retry subscribe ONE time. */
  let existing: PushSubscriptionLike | null = null;
  try {
    existing = await deps.getSubscription(registration);
  } catch {
    existing = null; // an unreadable state is treated as "none" — subscribe decides
  }

  let sub: PushSubscriptionLike;
  if (existing && isSameApplicationServerKey(existing, liveKey)) {
    sub = existing; // REUSE — the still-live subscription, no FCM round-trip
  } else {
    if (existing) {
      try {
        await deps.unsubscribe(existing);
      } catch {
        /* the stale subscription is already gone server-side; subscribe below is the recovery */
      }
    }
    /* 7b — subscribe, immediately, inside the gesture window; ONE rotation retry. */
    try {
      sub = await deps.subscribe(registration, liveKey);
    } catch (err) {
      if ((err as { name?: string })?.name === 'InvalidStateError') {
        try {
          const stale = await deps.getSubscription(registration);
          if (stale) await deps.unsubscribe(stale);
          sub = await deps.subscribe(registration, liveKey);
        } catch (retryErr) {
          return {
            ok: false,
            failure: classifySubscribeError(retryErr, { online: p.online }),
            permissionGranted: granted,
            errorId: mintPushErrorId(),
          };
        }
      } else {
        return {
          ok: false,
          failure: classifySubscribeError(err, { online: p.online }),
          permissionGranted: granted,
          errorId: mintPushErrorId(),
        };
      }
    }
  }

  /* 8 — save to the server; the response is verified (a granted permission
   *     without a SAVED subscription is NOT enabled — THE HONEST-STATE LAW). */
  let saved: { ok: boolean; status: number };
  try {
    saved = await deps.saveSubscription(sub);
  } catch {
    return { ok: false, failure: 'offline', permissionGranted: granted, errorId: mintPushErrorId() };
  }
  if (saved.status === 401 || saved.status === 403) {
    return { ok: false, failure: 'account-unavailable', permissionGranted: granted, errorId: mintPushErrorId() };
  }
  if (!saved.ok || saved.status >= 400) {
    return { ok: false, failure: 'save-failed', permissionGranted: granted, errorId: mintPushErrorId() };
  }

  return { ok: true };
}
