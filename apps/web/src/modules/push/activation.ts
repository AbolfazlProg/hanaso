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
  subscribe(registration: unknown, applicationServerKey: Uint8Array): Promise<PushSubscriptionLike>;
  saveSubscription(subscription: PushSubscriptionLike): Promise<{ ok: boolean; status: number }>;
}

/** Map a subscribe() DOMException to an honest failure kind. */
export function classifySubscribeError(err: unknown): PushFailureKind {
  const name = (err as { name?: string })?.name ?? '';
  if (name === 'NotAllowedError') return 'subscribe-refused';
  if (name === 'AbortError') return 'temporary'; // gesture lost mid-flow
  if (name === 'InvalidStateError' || name === 'InvalidCharacterError') return 'temporary';
  if (err instanceof TypeError) return 'offline'; // fetch-level network failure
  return 'temporary';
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
  if (!p.pushSupported) return { ok: false, failure: 'unsupported' };

  /* 2 — platform install requirement (iOS: push lives ONLY in the installed PWA) */
  if (p.ios && !p.standalone) return { ok: false, failure: 'install-required' };

  /* 3 — offline before any prompt (an offline prompt is a dead end) */
  if (!p.online) return { ok: false, failure: 'offline' };

  /* 4 — permission: a pre-denied permission is a SETTINGS block (the prompt
   *     cannot appear); only 'default' can honestly prompt now. */
  const before = deps.currentPermission();
  if (before === 'denied') return { ok: false, failure: 'permission-blocked' };
  if (before === 'unsupported') return { ok: false, failure: 'unsupported' };

  const perm = before === 'granted' ? 'granted' : await deps.requestPermission();
  if (perm !== 'granted') {
    /* 'denied' after a real prompt = the user rejected it here and now */
    return { ok: false, failure: 'permission-denied' };
  }
  const granted = true;

  /* 5 — the service worker (registration is a local browser call, not network) */
  let registration: unknown;
  try {
    registration = await deps.registerServiceWorker();
  } catch {
    return { ok: false, failure: 'temporary', permissionGranted: granted };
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
  if (!key) return { ok: false, failure: 'vapid-unavailable', permissionGranted: granted };

  /* 7 — subscribe, immediately, inside the gesture window */
  let sub: PushSubscriptionLike;
  try {
    sub = await deps.subscribe(registration, urlBase64ToUint8Array(key));
  } catch (err) {
    return { ok: false, failure: classifySubscribeError(err), permissionGranted: granted };
  }

  /* 8 — save to the server; the response is verified (a granted permission
   *     without a SAVED subscription is NOT enabled — THE HONEST-STATE LAW). */
  let saved: { ok: boolean; status: number };
  try {
    saved = await deps.saveSubscription(sub);
  } catch {
    return { ok: false, failure: 'offline', permissionGranted: granted };
  }
  if (saved.status === 401 || saved.status === 403) {
    return { ok: false, failure: 'account-unavailable', permissionGranted: granted };
  }
  if (!saved.ok || saved.status >= 400) {
    return { ok: false, failure: 'save-failed', permissionGranted: granted };
  }

  return { ok: true };
}
