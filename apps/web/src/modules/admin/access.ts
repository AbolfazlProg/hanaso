/**
 * HANASO — OWNER ADMIN PANEL access core (2026-12-27).
 *
 * The mission's security contract (§۳), implemented as ONE module every
 * admin surface flows through:
 *
 *  1. MASTER SWITCH — the panel is OFF unless `HANASO_ADMIN_KEY` is set.
 *     Unset key ⇒ every /admin page and every /api/admin/* route answers
 *     404 — the feature's code paths stay dead (the PREVIEW_MODE_KEY law,
 *     proven in production for the owner-QA namespace).
 *  2. IDENTITY — a VERIFIED account session (`hanaso_session` →
 *     app.sessions) is required; the account must be listed in
 *     `HANASO_OWNER_USER_IDS`. The role model is extensible
 *     (admin/support/content_editor/analyst reserved) — today only the
 *     owner role exists and is active.
 *  3. STEP-UP GATE — a valid session alone NEVER reaches the panel: the
 *     owner re-verifies a private credential (password or mnemonic phrase)
 *     and receives a short-lived httpOnly gate cookie. Its value is an
 *     HMAC over (sessionId, userId, issuedAt) keyed by HANASO_ADMIN_KEY —
 *     bound to THIS session (stealing the cookie to another session is
 *     useless), 2h TTL, SameSite=Strict, Secure, path=/.
 *  4. TYPED CONFIRMATION — sensitive mutations additionally require the
 *     action-specific confirmation word (the owner types it — the
 *     «تأیید مجدد» law). Never a bare button for destructive intent.
 *
 * Everything here is BACKEND enforcement; UI hiding is never the gate.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { NextResponse } from 'next/server';

import { resolveAccountFromRequest, SESSION_COOKIE_NAME, type AccountSession } from '@/lib/auth/server';

/** The gate cookie (step-up) — distinct from the login session cookie. */
export const ADMIN_GATE_COOKIE = 'hanaso_admin_gate';

/** Gate lifetime — 2 hours (short-lived by design; re-verify is cheap). */
export const ADMIN_GATE_TTL_MS = 2 * 60 * 60 * 1000;

/**
 * Gate freshness for SENSITIVE actions: even a valid gate older than this
 * needs a fresh gate (re-verify) before suspend/unsuspend/announcement-send.
 */
export const ADMIN_GATE_SENSITIVE_MAX_AGE_MS = 30 * 60 * 1000;

/** The extensible role model — only 'owner' is active today. */
export type AdminRole = 'owner' | 'admin' | 'support' | 'content_editor' | 'analyst';

/** The verified admin context a guarded surface receives. */
export interface AdminContext {
  readonly userId: string;
  readonly sessionId: string;
  readonly role: AdminRole;
  readonly gateIssuedAtMs: number;
}

/* ------------------------------------------------------------ master switch */

/** True only when the panel is switched on (env key present). */
export function adminPanelEnabled(): boolean {
  return typeof process.env.HANASO_ADMIN_KEY === 'string' && process.env.HANASO_ADMIN_KEY.length >= 16;
}

/**
 * The owner allowlist — comma-separated user ids in HANASO_OWNER_USER_IDS.
 * Malformed entries are skipped (never guessed): only exact uuid strings
 * grant the owner role.
 */
export function ownerUserIds(): string[] {
  const raw = process.env.HANASO_OWNER_USER_IDS ?? '';
  const seen = new Set<string>();
  for (const part of raw.split(',')) {
    const id = part.trim();
    if (UUID_RE.test(id)) seen.add(id);
  }
  return [...seen];
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * The role of a verified account — `null` when the account holds no admin
 * role. Today: owner allowlist only; the future role table plugs in HERE
 * (one function, every surface re-checked at once).
 */
export function adminRoleFor(userId: string): AdminRole | null {
  if (ownerUserIds().includes(userId)) return 'owner';
  return null;
}

/* ------------------------------------------------------------- gate cookie */

/**
 * The gate cookie value: `<issuedAtMs>.<hmac>` where the hmac covers the
 * session AND user binding — a cookie from one session cannot open another.
 */
export function gateCookieValue(key: string, sessionId: string, userId: string, issuedAtMs: number): string {
  const hmac = createHmac('sha256', key).update(`admin-gate-v1|${sessionId}|${userId}|${issuedAtMs}`).digest('hex');
  return `${issuedAtMs}.${hmac}`;
}

/** Parse + verify a gate cookie value against the CURRENT session. */
export function verifyGateCookie(
  raw: string | null | undefined,
  key: string,
  sessionId: string,
  userId: string,
  nowMs: number = Date.now(),
): { ok: true; issuedAtMs: number } | { ok: false } {
  if (!raw) return { ok: false };
  const dot = raw.indexOf('.');
  if (dot <= 0) return { ok: false };
  const issuedAtMs = Number(raw.slice(0, dot));
  if (!Number.isSafeInteger(issuedAtMs) || issuedAtMs <= 0) return { ok: false };
  if (nowMs - issuedAtMs > ADMIN_GATE_TTL_MS) return { ok: false }; // expired
  if (nowMs < issuedAtMs - 60_000) return { ok: false }; // clock skew floor
  const expected = Buffer.from(gateCookieValue(key, sessionId, userId, issuedAtMs));
  const given = Buffer.from(raw);
  if (given.length !== expected.length) return { ok: false };
  return timingSafeEqual(given, expected) ? { ok: true, issuedAtMs } : { ok: false };
}

/** Cookie attributes for the gate — one source for set AND clear. */
export function gateCookieAttrs(expires: Date) {
  return {
    path: '/',
    httpOnly: true,
    sameSite: 'strict' as const, // the panel is same-site only — stricter than Lax
    secure: process.env.NODE_ENV === 'production',
    expires,
  };
}

/* ------------------------------------------------- typed confirmations (§۳) */

/** Sensitive actions and their Persian confirmation words (the owner types one). */
export const SENSITIVE_ACTIONS = {
  'user.suspend': 'تعلیق',
  'user.unsuspend': 'رفع تعلیق',
  'announcement.send': 'ارسال',
  'support.resolve': 'بستن',
} as const;

export type SensitiveAction = keyof typeof SENSITIVE_ACTIONS;

/** The expected confirmation word for an action. */
export function confirmationWordFor(action: SensitiveAction): string {
  return SENSITIVE_ACTIONS[action];
}

/** Exact-match (trimmed) check of a typed confirmation word. */
export function confirmWordOk(action: SensitiveAction, given: unknown): boolean {
  if (typeof given !== 'string') return false;
  return given.trim() === confirmationWordFor(action);
}

/**
 * Extract the typed confirmation word from the request header
 * (x-admin-confirm). Persian words cannot ride raw header bytes — the client
 * sends encodeURIComponent(word); this seam decodes it (falls back to the
 * raw value when not encoded — an exact match will then fail honestly).
 */
export function confirmHeader(req: Request): string | null {
  const raw = req.headers.get('x-admin-confirm');
  if (raw === null) return null;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/* ------------------------------------------------------------- the resolver */

export type AdminAccess =
  | { ok: true; ctx: AdminContext }
  | { ok: false; reason: 'disabled' | 'no_session' | 'not_admin' | 'gate_required' | 'gate_stale' };

/**
 * The FULL backend chain for one request:
 *   master switch → verified account session → admin role → gate cookie.
 * `sensitive: true` additionally requires a FRESH gate (≤30 min).
 * `skipGate: true` (the unlock/lock routes only) resolves the session +
 * role WITHOUT requiring a gate — the gate cookie is minted/cleared
 * by those routes themselves.
 */
export async function resolveAdminAccess(
  req: Request,
  options: { sensitive?: boolean; skipGate?: boolean } = {},
  nowMs: number = Date.now(),
): Promise<AdminAccess> {
  const key = process.env.HANASO_ADMIN_KEY;
  if (!adminPanelEnabled()) return { ok: false, reason: 'disabled' };

  const account: AccountSession | null = await resolveAccountFromRequest(req);
  if (!account) return { ok: false, reason: 'no_session' };

  const role = adminRoleFor(account.userId);
  if (!role) return { ok: false, reason: 'not_admin' };

  if (options.skipGate) {
    return { ok: true, ctx: { userId: account.userId, sessionId: account.sessionId, role, gateIssuedAtMs: 0 } };
  }

  const raw = gateCookieFromRequest(req);
  const gate = verifyGateCookie(raw, key as string, account.sessionId, account.userId, nowMs);
  if (!gate.ok) return { ok: false, reason: 'gate_required' };
  if (options.sensitive && nowMs - gate.issuedAtMs > ADMIN_GATE_SENSITIVE_MAX_AGE_MS) {
    return { ok: false, reason: 'gate_stale' };
  }
  return {
    ok: true,
    ctx: { userId: account.userId, sessionId: account.sessionId, role, gateIssuedAtMs: gate.issuedAtMs },
  };
}

/** Parse the LAST gate cookie value off a raw cookie header. */
export function gateCookieFromRequest(req: Request): string | null {
  const header = req.headers.get('cookie') ?? '';
  const re = new RegExp(`(?:^|;\\s*)${ADMIN_GATE_COOKIE}=([^;]+)`, 'g');
  let last: string | null = null;
  for (const m of header.matchAll(re)) last = m[1] ?? null;
  if (!last) return null;
  try {
    return decodeURIComponent(last);
  } catch {
    return null;
  }
}

/**
 * The RSC twin of resolveAdminAccess — for /admin PAGES (next/headers seam):
 *   master switch → verified account session → role → gate cookie.
 * Same reasons, same order; the caller maps reasons to notFound()/redirect.
 */
export async function resolveAdminAccessRsc(options: { skipGate?: boolean } = {}): Promise<AdminAccess> {
  const key = process.env.HANASO_ADMIN_KEY;
  if (!adminPanelEnabled()) return { ok: false, reason: 'disabled' };

  let account: AccountSession | null = null;
  try {
    const { cookies } = await import('next/headers');
    const jar = await cookies();
    const token = jar.get(SESSION_COOKIE_NAME)?.value ?? null;
    if (token) {
      const { resolveSession } = await import('@/modules/auth/session');
      account = await resolveSession(token);
    }
  } catch {
    account = null;
  }
  if (!account) return { ok: false, reason: 'no_session' };

  const role = adminRoleFor(account.userId);
  if (!role) return { ok: false, reason: 'not_admin' };

  if (options.skipGate) {
    return { ok: true, ctx: { userId: account.userId, sessionId: account.sessionId, role, gateIssuedAtMs: 0 } };
  }

  let raw: string | null = null;
  try {
    const { cookies } = await import('next/headers');
    const jar = await cookies();
    raw = jar.get(ADMIN_GATE_COOKIE)?.value ?? null;
  } catch {
    raw = null;
  }
  const gate = verifyGateCookie(raw, key as string, account.sessionId, account.userId);
  if (!gate.ok) return { ok: false, reason: 'gate_required' };
  return {
    ok: true,
    ctx: { userId: account.userId, sessionId: account.sessionId, role, gateIssuedAtMs: gate.issuedAtMs },
  };
}

/** Cookie-clearing helper shared by the gate routes. */
export function clearGateCookie(response: NextResponse): void {
  response.cookies.set(ADMIN_GATE_COOKIE, '', { ...gateCookieAttrs(new Date(0)), maxAge: 0 });
}
