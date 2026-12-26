/**
 * account-security-push-email CP4 — the independent-loading laws.
 *
 * The owner's report: pressing one button (e.g. «تأیید ایمیل») put OTHER
 * buttons into Loading/Disabled. The law: every action owns its flag; only
 * ITS button spins; a re-submit of the same action is refused; DIFFERENT
 * actions run concurrently; a finish restores only its own button.
 *
 * Surfaces (the owner's list): email verify · recovery-email add/remove ·
 * OTP request/verify · password change · Google login (a link — no shared
 * flag) · logout other devices · push enable/test/disable · the signup
 * wizard's refetch/verify pair · the recover doors.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const SECURITY = readFileSync('src/app/settings/security/security-view.tsx', 'utf8');
const NOTIF = readFileSync('src/app/settings/notification-setting.tsx', 'utf8');
const SIGNUP = readFileSync('src/app/auth/signup/signup-wizard.tsx', 'utf8');
const RECOVER = readFileSync('src/app/auth/recover/recover-view.tsx', 'utf8');
const LOGIN = readFileSync('src/app/auth/login/login-view.tsx', 'utf8');

describe('CP4 — every surface uses per-action independent loading', () => {
  it('the security page: the 10-action registry with the ref-guard (CP24 baseline intact)', () => {
    for (const action of [
      "'password'",
      "'username'",
      "'enroll'",
      "'verify-enroll'",
      "'email-code'",
      "'email-verify'",
    ]) {
      expect(SECURITY).toContain(`beginAction(${action})`);
    }
    /* the logout pair routes through a typed key variable */
    expect(SECURITY).toContain("const key: SecurityAction = all ? 'logout-all' : 'logout'");
    expect(SECURITY).toContain('beginAction(key)');
    expect(SECURITY).toContain('busyRef = useRef<Set<SecurityAction>>');
    expect(SECURITY).toContain('return false; // duplicate submit of the SAME operation');
  });

  it('the push settings: enable / test / disable each own their flag', () => {
    expect(NOTIF).toContain("type NotifAction = 'enable' | 'test' | 'disable'");
    for (const action of ["'enable'", "'test'", "'disable'"]) {
      expect(NOTIF).toContain(`beginAction(${action})`);
    }
    /* each button renders its OWN busy — a shared `disabled={busy}` is gone */
    expect(NOTIF).toContain("disabled={busy('test')}");
    expect(NOTIF).toContain("disabled={busy('disable')}");
    expect(NOTIF).toContain("disabled={busy('enable')}");
    expect(NOTIF).not.toContain('disabled={busy}');
  });

  it('the signup wizard: refetch never spins the verify button (the exact reported pair)', () => {
    expect(SIGNUP).toContain("type WizardAction = 'register' | 'enroll' | 'refetch' | 'verify'");
    expect(SIGNUP).toContain("loading={busy('verify')}");
    expect(SIGNUP).toContain("refetchBusy={busy('refetch')}");
    expect(SIGNUP).toContain("loading={busy('register')}");
    expect(SIGNUP).toContain("loading={busy('enroll')}");
    /* the OLD shared flag is gone */
    expect(SIGNUP).not.toContain('const [busy, setBusy] = useState(false)');
  });

  it('the recover view: the three doors never bleed busy state across each other', () => {
    expect(RECOVER).toContain("type RecoverAction = 'phrase-recover' | 'email-request' | 'email-verify'");
    expect(RECOVER).toContain("loading={busy('phrase-recover')}");
    expect(RECOVER).toContain("busy(codeSent ? 'email-verify' : 'email-request')");
    expect(RECOVER).not.toContain('const [busy, setBusy] = useState(false)');
  });

  it('the login form: its one submit owns its flag; Google is a link (nothing to share)', () => {
    expect(LOGIN).toContain('const [busy, setBusy] = useState(false)');
    expect(LOGIN).toContain('loading={busy}');
    expect(LOGIN).toMatch(/GoogleButton[^>]*href/);
  });
});

describe('CP4 — the pattern law: the ref-guard against double-fire', () => {
  it('every per-action surface guards same-action re-submits synchronously', () => {
    for (const source of [SECURITY, NOTIF, SIGNUP, RECOVER]) {
      expect(source).toContain('busyRef.current.has(key)');
      expect(source).toMatch(/setBusyActions\(new Set\(busyRef\.current\)\)/);
    }
  });

  it('independent operations never disable each other (no whole-page lock)', () => {
    /* no surface disables a DIFFERENT action's button while one runs — the
     * only `disabled=` props bind to that same button's own action key */
    expect(NOTIF).not.toMatch(/disabled=\{busy\(\s*['"][^'"]+['"]\s*\|\|/);
    expect(SECURITY).not.toMatch(/disabled=\{busy\(\s*['"][^'"]+['"]\s*\|\|/);
  });
});
