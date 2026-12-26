/**
 * HANASO — the security settings client twin (M2 · AUTH-PASSWORD).
 *
 * Sections: password (change — or SET, when the account was born
 * google/phrase), username (the login handle, settable once), the
 * recovery/login method cards (mnemonic enroll, email link, google link —
 * unlinkable except the password, which is CHANGED not removed), and the
 * devices list with logout/logout-all. Every state message is the API's
 * honest Persian envelope text or fa.auth copy — never internals.
 */
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AtSign, BadgeCheck, KeyRound, Laptop, Mail, ShieldCheck, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AUTH_INPUT_BASE, AuthBanner, AuthField, PasswordField } from '@/components/auth/auth-fields';
import { copyTextToClipboard } from '@/lib/clipboard';
import { PhraseBackupPanel } from '@/components/auth/phrase-backup-panel';
import { SecuritySectionsGhost } from './security-ghost';
import { fa } from '@/messages/fa';
import { validatePassword, validateUsername } from '@/modules/auth/password-policy';
import { notify } from '@/modules/notifications/emit';
import { clientLocalDayKey } from '@/modules/notifications/local-time';

interface MethodRow {
  provider: string;
  verifiedAt: string | null;
  createdAt: string;
  lastUsedAt: string | null;
}
interface SessionRow {
  id: string;
  method: string | null;
  deviceLabel: string | null;
  ipPrefix: string | null;
  createdAt: string;
  lastSeenAt: string;
  current: boolean;
}
interface MethodsData {
  user: { id: string; username: string | null; displayName: string | null; email: string | null } | null;
  methods: MethodRow[];
  sessions: SessionRow[];
  featureState: { email: boolean; google: boolean; sms: boolean };
}

const PROVIDER_LABEL: Record<string, string> = {
  password: fa.auth.methodPassword,
  mnemonic: fa.auth.methodMnemonic,
  email: fa.auth.methodEmail,
  google: fa.auth.methodGoogle,
  sms: fa.auth.methodSms,
};

const faDate = (iso: string) => new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(new Date(iso));

/* PROD-REMAINING CP24 — the per-action keys: each button on this page owns
 * exactly one; concurrent different actions run at the same time, a
 * re-submit of the same operation is refused while in flight. */
type SecurityAction =
  | 'password'
  | 'username'
  | 'unlink:email'
  | 'unlink:google'
  | 'logout'
  | 'logout-all'
  | 'enroll'
  | 'verify-enroll'
  | 'email-code'
  | 'email-verify';

export function SecurityView() {
  const router = useRouter();
  const [data, setData] = useState<MethodsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  /* PROD-REMAINING CP24 — per-action independent loading: EVERY action key
   * owns its own busy flag. The REF owns the synchronous truth (a rapid
   * double-click before any re-render must NEVER fire twice — the state
   * alone is too slow), the STATE mirrors it for rendering. Concurrent
   * DIFFERENT actions all run; a re-submit of the SAME action is refused
   * while it is in flight; a finish restores ONLY its own button — the old
   * shared `busy` locked every button on the page at once, the exact
   * reported bug). */
  const busyRef = useRef<Set<SecurityAction>>(new Set());
  const [busyActions, setBusyActions] = useState<ReadonlySet<SecurityAction>>(new Set());
  const beginAction = (key: SecurityAction): boolean => {
    if (busyRef.current.has(key)) return false; // duplicate submit of the SAME operation
    busyRef.current.add(key);
    setBusyActions(new Set(busyRef.current));
    return true;
  };
  const endAction = (key: SecurityAction) => {
    if (!busyRef.current.has(key)) return;
    busyRef.current.delete(key);
    setBusyActions(new Set(busyRef.current));
  };
  const busy = (key: SecurityAction) => busyActions.has(key);

  /* password change/set */
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newConfirm, setNewConfirm] = useState('');
  const [pwError, setPwError] = useState<string | null>(null);

  /* username set */
  const [username, setUsername] = useState('');
  const [usernameError, setUsernameError] = useState<string | null>(null);

  /* email link */
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  /* CP3 — FIELD-LEVEL errors: the message lands beside the exact field it
   * is about, the invalid field is marked, and the entered values are
   * NEVER wiped by a temporary error (only success clears them). */
  const [emailFieldError, setEmailFieldError] = useState<string | null>(null);
  const [codeFieldError, setCodeFieldError] = useState<string | null>(null);

  /* mnemonic enroll wizard */
  const [wizard, setWizard] = useState<{ registrationId: string; words: string[]; positions: number[] } | null>(null);
  const [wizardStep, setWizardStep] = useState<'phrase' | 'quiz'>('phrase');
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/methods');
      const json = (await res.json()) as { ok?: boolean; data?: MethodsData; error?: { message?: string } };
      if (json.ok && json.data) setData(json.data);
      else setError(json.error?.message ?? fa.auth.genericError);
    } catch {
      setError(fa.auth.genericError);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function call(
    url: string,
    body: unknown,
  ): Promise<{ res: Response; json: { ok?: boolean; data?: Record<string, unknown>; error?: { message?: string } } }> {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    const json = (await res.json()) as { ok?: boolean; data?: Record<string, unknown>; error?: { message?: string } };
    return { res, json };
  }

  async function changePassword() {
    const hasNow = has('password');
    const check = validatePassword(newPassword, {
      username: data?.user?.username ?? null,
      email: data?.user?.email ?? null,
    });
    if (!check.ok) {
      setPwError(
        check.reason === 'too_short'
          ? 'رمز عبور جدید باید دست‌کم ۸ نویسه باشد.'
          : check.reason === 'too_common'
            ? 'این رمز خیلی رایج است — یکی نامعمول‌تر انتخاب کن.'
            : check.reason === 'contains_identifier'
              ? 'رمز عبور نباید نام کاربری یا ایمیلت را در خود داشته باشد.'
              : fa.auth.strengthNeeds,
      );
      return;
    }
    if (newPassword !== newConfirm) {
      setPwError(fa.auth.passwordsDontMatch);
      return;
    }
    setPwError(null);
    if (!beginAction('password')) return;
    setError(null);
    setOk(null);
    try {
      const payload: Record<string, string> = { newPassword };
      if (hasNow) payload.currentPassword = currentPassword;
      const { res, json } = await call('/api/auth/password/change', payload);
      if (!res.ok || !json.ok) {
        setError(json.error?.message ?? fa.auth.genericError);
        return;
      }
      setCurrentPassword('');
      setNewPassword('');
      setNewConfirm('');
      setOk(hasNow ? fa.auth.passwordChangeOk : fa.auth.passwordSetOk);
      /* POST-RELEASE CP13 — the security event reaches the in-app track
       * right after the REAL success (session-scoped: the confirmation
       * belongs to THIS act, not to the day). */
      notify({
        category: 'security',
        title: fa.inAppNotifications.securityPasswordTitle,
        body: fa.inAppNotifications.securityPasswordBody,
        dedupe: { key: 'password-changed', scope: 'session', dayKey: clientLocalDayKey() },
      });
      await load();
    } catch {
      /* CP24 — a dead network is NEVER silence (the old un-caught fetch
       * left the button unlocking with zero feedback). */
      setError(fa.auth.networkError);
    } finally {
      endAction('password');
    }
  }

  async function setUsernameSubmit() {
    const check = validateUsername(username);
    if (!check.ok) {
      setUsernameError(
        check.reason === 'too_short'
          ? 'نام کاربری باید دست‌کم ۳ نویسه باشد.'
          : check.reason === 'too_long'
            ? 'نام کاربری حداکثر ۳۰ نویسه می‌تواند باشد.'
            : check.reason === 'reserved'
              ? 'این نام کاربری رزرو شده است.'
              : 'فقط حروف انگلیسی، رقم و ـ (خط زیر) — ۳ تا ۳۰ نویسه.',
      );
      return;
    }
    setUsernameError(null);
    if (!beginAction('username')) return;
    setError(null);
    setOk(null);
    try {
      const { res, json } = await call('/api/auth/account/username', { username });
      if (!res.ok || !json.ok) {
        setUsernameError(json.error?.message ?? fa.auth.genericError);
        return;
      }
      setOk(fa.auth.usernameSetOk);
      await load();
    } catch {
      setError(fa.auth.networkError);
    } finally {
      endAction('username');
    }
  }

  async function unlink(provider: string) {
    const key = `unlink:${provider}` as SecurityAction;
    if (!beginAction(key)) return;
    setError(null);
    setOk(null);
    try {
      const { res, json } = await call('/api/auth/methods/unlink', { provider });
      if (!res.ok || !json.ok) {
        setError(json.error?.message ?? fa.auth.genericError);
        return;
      }
      setOk(fa.auth.methodRemoved);
      await load();
    } catch {
      setError(fa.auth.networkError);
    } finally {
      endAction(key);
    }
  }

  async function logout(all: boolean) {
    if (all && !window.confirm(fa.auth.logoutAllConfirm)) return;
    const key: SecurityAction = all ? 'logout-all' : 'logout';
    if (!beginAction(key)) return;
    try {
      await call(`/api/auth/session/${all ? 'end-all' : 'end'}`, {});
      if (all) {
        setOk(fa.auth.logoutAllOk);
        /* POST-RELEASE CP13 — the other-devices logout is a security event
         * the learner chose to hear about (session-scoped confirmation). */
        notify({
          category: 'security',
          title: fa.inAppNotifications.securityLogoutAllTitle,
          body: fa.inAppNotifications.securityLogoutAllBody,
          dedupe: { key: 'logout-all', scope: 'session', dayKey: clientLocalDayKey() },
        });
      } else router.push('/');
      router.refresh();
    } catch {
      setError(fa.auth.networkError);
    } finally {
      endAction(key);
    }
  }

  async function startEnroll() {
    if (!beginAction('enroll')) return;
    setError(null);
    try {
      const { res, json } = await call('/api/auth/mnemonic/enroll', {});
      if (!res.ok || !json.ok || !json.data) {
        setError(json.error?.message ?? fa.auth.genericError);
        return;
      }
      setWizard({
        registrationId: json.data.registrationId as string,
        words: json.data.words as string[],
        positions: json.data.positions as number[],
      });
      setWizardStep('phrase');
      setConfirmed(false);
      setAnswers({});
    } catch {
      setError(fa.auth.networkError);
    } finally {
      endAction('enroll');
    }
  }

  async function verifyEnroll() {
    if (!wizard) return;
    if (!beginAction('verify-enroll')) return;
    setError(null);
    try {
      const payload = wizard.positions.map((position) => ({ position, word: answers[position] ?? '' }));
      const { res, json } = await call('/api/auth/mnemonic/verify', {
        registrationId: wizard.registrationId,
        answers: payload,
      });
      if (!res.ok || !json.ok) {
        setError(json.error?.message ?? fa.auth.signupQuizWrong);
        return;
      }
      setWizard(null);
      setOk(fa.auth.phraseEnrollOk);
      /* POST-RELEASE CP13 — a recovery door became active: the recovery
       * event family speaks once per successful enrollment. */
      notify({
        category: 'recovery',
        title: fa.inAppNotifications.recoveryTitle,
        body: fa.inAppNotifications.recoveryBody,
        dedupe: { key: 'recovery-phrase', scope: 'session', dayKey: clientLocalDayKey() },
      });
      await load();
    } catch {
      setError(fa.auth.networkError);
    } finally {
      endAction('verify-enroll');
    }
  }

  /* CP5 — the REAL copy button on the web verify page (the Clipboard API
   * ladder with an honest fallback — see lib/clipboard.ts; the EMAIL can
   * never have one because clients block JS). */
  const [codeCopied, setCodeCopied] = useState<'idle' | 'copied' | 'manual'>('idle');

  async function copyCode() {
    const normalized = code.trim();
    if (!/^\d{6}$/.test(normalized)) {
      setCodeFieldError('کد باید ۶ رقم باشد.');
      return;
    }
    const ok = await copyTextToClipboard(normalized);
    setCodeCopied(ok ? 'copied' : 'manual');
    setTimeout(() => setCodeCopied('idle'), 2200);
  }

  async function requestLinkCode() {
    /* CP3 — fail fast: a bad format never pays a round-trip */
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setEmailFieldError('فرمت ایمیل واردشده صحیح نیست.');
      return;
    }
    setEmailFieldError(null);
    setCodeFieldError(null);
    if (!beginAction('email-code')) return;
    setError(null);
    setOk(null);
    try {
      const { res, json } = await call('/api/auth/email/request', { email: normalizedEmail, purpose: 'link' });
      if (!res.ok || !json.ok) {
        const apiCode = (json as { error?: { code?: string } }).error?.code;
        /* field-level: about the ADDRESS; form-level: transport/rate/session */
        if (apiCode === 'auth/validation_failed') setEmailFieldError('فرمت ایمیل واردشده صحیح نیست.');
        else setError(json.error?.message ?? fa.auth.genericError);
        return;
      }
      setEmail(normalizedEmail);
      setCodeSent(true);
      setOk('کد به ایمیلت رفت — پوشهٔ هرزنامه را هم چک کن.');
    } catch {
      setError(fa.auth.networkError);
    } finally {
      endAction('email-code');
    }
  }

  async function verifyLinkCode() {
    const normalizedCode = code.trim();
    if (!/^\d{6}$/.test(normalizedCode)) {
      setCodeFieldError('کد باید ۶ رقم باشد.');
      return;
    }
    setCodeFieldError(null);
    if (!beginAction('email-verify')) return;
    setError(null);
    try {
      const { res, json } = await call('/api/auth/email/verify', {
        email: email.trim().toLowerCase(),
        code: normalizedCode,
        purpose: 'link',
      });
      if (!res.ok || !json.ok) {
        const apiCode = (json as { error?: { code?: string } }).error?.code;
        /* CP3 — the OTP family lands beside the CODE field; ownership beside
         * the EMAIL field; transport/rate/session stay form-level */
        if (apiCode?.startsWith('auth/otp_') || apiCode === 'auth/validation_failed') {
          setCodeFieldError(json.error?.message ?? fa.auth.genericError);
        } else if (apiCode === 'auth/email_owned_by_other') {
          setEmailFieldError(json.error?.message ?? fa.auth.genericError);
        } else {
          setError(json.error?.message ?? fa.auth.genericError);
        }
        return;
      }
      /* success clears; an error path NEVER wiped the user's input */
      setCodeSent(false);
      setCode('');
      setEmail('');
      setOk(fa.auth.emailLinkOk);
      await load();
    } catch {
      setError(fa.auth.networkError);
    } finally {
      endAction('email-verify');
    }
  }

  if (!data) {
    /* POST-RELEASE CP12 — two honest loading states:
     *  - the fetch is IN FLIGHT → the structural ghost (security-ghost.tsx,
     *    the same one the route phase renders — never a floating text line);
     *  - the fetch FAILED → the honest error + retry, never an eternal
     *    ghost (the old code left a vanished-API user staring at shimmer
     *    forever — the ghost had no way out). */
    if (error) {
      return (
        <div className="flex flex-col gap-3">
          <AuthBanner tone="error">{error}</AuthBanner>
          <Button type="button" size="main" onClick={() => void load()} className="w-fit">
            {fa.auth.retryLoad}
          </Button>
        </div>
      );
    }
    return <SecuritySectionsGhost />;
  }

  const has = (provider: string) => data.methods.some((m) => m.provider === provider);

  /* POST-RELEASE CP18 — the method cards ACT: an INACTIVE method's card
   * carries the action that leads to its form (the owner's order — no
   * click-dead rows). The sections below carry the matching
   * data-security-section anchors. */
  const scrollToMethodSection = (provider: string) => {
    document
      .querySelector(`[data-security-section="${provider}"]`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  /* Recovery readiness: a password alone cannot save a forgotten password —
   * the owner's rule: nudge until at least ONE recovery door is active. */
  const recoveryReady = has('mnemonic') || has('email') || has('google');

  return (
    <div className="flex flex-col gap-8">
      {error ? <AuthBanner tone="error">{error}</AuthBanner> : null}
      {ok ? (
        <AuthBanner tone="success" role="status">
          {ok}
        </AuthBanner>
      ) : null}

      {/* ---- the recovery-readiness warning (owner 2026-11-25) ---- */}
      {!recoveryReady ? (
        <section role="alert" className="flex flex-col gap-2 rounded-md border-2 border-shu/60 bg-shu/5 px-4 py-3.5">
          <h2 className="flex items-center gap-2 text-body font-black text-shu-deep">
            <TriangleAlert aria-hidden className="size-5 shrink-0" />
            {fa.auth.recoveryNoneActiveTitle}
          </h2>
          <p className="text-small leading-[var(--leading-fa)] text-ink">{fa.auth.recoveryNoneActiveBody}</p>
        </section>
      ) : null}

      {/* ---- password: change or set ---- */}
      <section className="flex flex-col gap-3" data-security-section="password">
        <h2 className="flex items-center gap-2 text-lead font-black text-ink">
          <KeyRound aria-hidden className="size-5 text-indigo" />
          {fa.auth.passwordSectionTitle}
        </h2>
        <form
          className="flex flex-col gap-3 rounded-md border-2 border-indigo/25 bg-card p-4"
          onSubmit={(e) => {
            e.preventDefault();
            void changePassword();
          }}
        >
          <p className="text-small leading-relaxed text-ink-soft">
            {has('password') ? fa.auth.passwordChangeBody : fa.auth.passwordSetBody}
          </p>
          {has('password') ? (
            <PasswordField
              label={fa.auth.currentPasswordLabel}
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          ) : null}
          <PasswordField
            label={fa.auth.newPasswordLabel}
            meter
            required
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <PasswordField
            label={fa.auth.confirmLabel}
            required
            autoComplete="new-password"
            value={newConfirm}
            onChange={(e) => setNewConfirm(e.target.value)}
          />
          {pwError ? <AuthBanner tone="error">{pwError}</AuthBanner> : null}
          <Button type="submit" variant="cta" size="main" loading={busy('password')} className="w-full sm:w-auto">
            {has('password') ? fa.auth.passwordChangeCta : fa.auth.passwordSetCta}
          </Button>
        </form>
      </section>

      {/* ---- username: the login handle ---- */}
      <section className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-lead font-black text-ink">
          <AtSign aria-hidden className="size-5 text-indigo" />
          {fa.auth.usernameSectionTitle}
        </h2>
        {data.user?.username ? (
          <p className="rounded-md border-2 border-success/40 bg-success/5 px-3 py-2.5 text-small font-bold text-success">
            {fa.auth.usernameCurrent(data.user.username)}
          </p>
        ) : (
          <form
            className="flex flex-col gap-3 rounded-md border-2 border-indigo/25 bg-card p-4"
            onSubmit={(e) => {
              e.preventDefault();
              void setUsernameSubmit();
            }}
          >
            <p className="text-small leading-relaxed text-ink-soft">{fa.auth.usernameSetBody}</p>
            <AuthField
              label={fa.auth.usernameLabel}
              hint={fa.auth.usernameHint}
              latin
              required
              autoComplete="username"
              placeholder={fa.auth.usernamePlaceholder}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            {usernameError ? <AuthBanner tone="error">{usernameError}</AuthBanner> : null}
            <Button type="submit" size="main" loading={busy('username')} className="w-full sm:w-auto">
              {fa.auth.usernameSetCta}
            </Button>
          </form>
        )}
      </section>

      {/* ---- the recovery/login method cards ---- */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lead font-black text-ink">{fa.auth.methodsTitle}</h2>
        <div className="flex flex-col gap-2">
          {(['password', 'mnemonic', 'google', 'email', 'sms'] as const).map((provider) => {
            const row = data.methods.find((m) => m.provider === provider);
            const icon =
              provider === 'password' ? (
                <KeyRound aria-hidden className="size-5 text-indigo" />
              ) : provider === 'mnemonic' ? (
                <ShieldCheck aria-hidden className="size-5 text-indigo" />
              ) : provider === 'google' ? (
                <BadgeCheck aria-hidden className="size-5 text-indigo" />
              ) : provider === 'sms' ? (
                <Laptop aria-hidden className="size-5 text-indigo" />
              ) : (
                <Mail aria-hidden className="size-5 text-indigo" />
              );
            const disabledRow = provider === 'sms';
            return (
              <div
                key={provider}
                className={[
                  'flex flex-wrap items-center justify-between gap-2 rounded-md border-2 px-3 py-2.5',
                  disabledRow
                    ? 'border-dashed border-ink-faint/40 bg-surface-warm/50'
                    : 'border-indigo/30 bg-surface-warm',
                ].join(' ')}
              >
                <span className="inline-flex items-center gap-2 text-body font-bold text-ink">
                  {icon}
                  {PROVIDER_LABEL[provider]}
                  {disabledRow ? (
                    <span className="rounded-full bg-ink-soft/10 px-2 py-0.5 text-micro font-bold text-ink-soft">
                      {fa.auth.soon}
                    </span>
                  ) : row ? (
                    <span className="rounded-full bg-success/15 px-2 py-0.5 text-micro font-black text-success">
                      {fa.auth.methodActive}
                    </span>
                  ) : (
                    <span className="rounded-full bg-ink-soft/10 px-2 py-0.5 text-micro font-bold text-ink-soft">
                      —
                    </span>
                  )}
                </span>
                {provider === 'password' && row ? (
                  <span className="text-caption text-ink-soft">{fa.auth.methodPrimaryHint}</span>
                ) : provider === 'mnemonic' && row ? (
                  <button
                    type="button"
                    onClick={() => void startEnroll()}
                    disabled={busy('enroll') || wizard !== null}
                    className="cursor-pointer rounded-sm text-caption font-bold text-ai underline decoration-2 underline-offset-4 transition-colors hover:text-ai-deep focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-shu disabled:opacity-50"
                  >
                    {fa.auth.phraseRegenerateCta}
                  </button>
                ) : row ? (
                  <button
                    type="button"
                    onClick={() => void unlink(provider)}
                    disabled={busy(`unlink:${provider}` as SecurityAction)}
                    className="cursor-pointer text-caption font-bold text-shu underline decoration-2 underline-offset-4 disabled:opacity-50"
                  >
                    {fa.auth.methodRemove}
                  </button>
                ) : disabledRow ? (
                  <span className="text-caption text-ink-soft">{fa.auth.smsSoon}</span>
                ) : (
                  /* POST-RELEASE CP18 — the INACTIVE card ACTS: the action
                   * leads to the method's own form section (the owner's
                   * order: no click-dead rows). */
                  <button
                    type="button"
                    data-method-card-action={provider}
                    onClick={() => scrollToMethodSection(provider)}
                    className="cursor-pointer rounded-sm text-caption font-bold text-ai underline decoration-2 underline-offset-4 transition-colors hover:text-ai-deep focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-shu"
                  >
                    {provider === 'password'
                      ? fa.auth.methodCardSetupPassword
                      : provider === 'mnemonic'
                        ? fa.auth.methodCardEnroll
                        : fa.auth.methodCardLink}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ---- the mnemonic activation prompt (never mandatory) ---- */}
      {!has('mnemonic') && !wizard && (
        <section
          className="flex flex-col gap-3 rounded-md border-2 border-indigo/40 bg-indigo-wash px-4 py-4"
          data-security-section="mnemonic"
        >
          <h3 className="flex items-center gap-2 text-body font-black text-indigo">
            <ShieldCheck aria-hidden className="size-5 shrink-0" />
            {fa.auth.mnemonicMissing}
          </h3>
          <p className="text-small leading-relaxed text-ink-soft">{fa.auth.mnemonicMissingBody}</p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void startEnroll()}
            loading={busy('enroll')}
            className="self-start"
          >
            {fa.auth.mnemonicEnrollCta}
          </Button>
        </section>
      )}

      {/* ---- the inline enroll wizard (fresh phrase OR replacement — the
       * plaintext is never stored, so «seeing it again» IS building a new
       * one; the old phrase retires the moment the new quiz passes) ---- */}
      {wizard && (
        <section className="flex flex-col gap-3 rounded-md border-2 border-indigo bg-card px-4 py-4">
          {wizardStep === 'phrase' && (
            <>
              <h3 className="text-body font-black text-ink">{fa.auth.signupStepPhraseTitle}</h3>
              <p className="text-caption leading-relaxed text-ink-soft">{fa.auth.signupStepPhraseBody}</p>
              <PhraseBackupPanel words={wizard.words} username={data.user?.username ?? null} />
              <label className="flex items-start gap-2 text-small text-ink">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  className="mt-1 size-4 accent-indigo"
                />
                <span className="leading-relaxed">{fa.auth.signupConfirmSaved}</span>
              </label>
              <Button
                variant="cta"
                size="main"
                disabled={!confirmed}
                onClick={() => setWizardStep('quiz')}
                className="w-full sm:w-auto"
              >
                {fa.common.continue}
              </Button>
            </>
          )}
          {wizardStep === 'quiz' && (
            <>
              <h3 className="text-body font-black text-ink">{fa.auth.signupStepQuizTitle}</h3>
              <p className="text-caption leading-relaxed text-ink-soft">{fa.auth.signupStepQuizBody}</p>
              {wizard.positions.map((position) => (
                <input
                  key={position}
                  dir="ltr"
                  value={answers[position] ?? ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [position]: e.target.value }))}
                  placeholder={fa.auth.signupQuizInput(position)}
                  className={AUTH_INPUT_BASE + 'text-left font-mono text-small'}
                  autoComplete="off"
                  spellCheck={false}
                />
              ))}
              <Button size="sm" variant="cta" loading={busy('verify-enroll')} onClick={() => void verifyEnroll()}>
                {fa.auth.signupQuizSubmit}
              </Button>
            </>
          )}
        </section>
      )}

      {/* ---- linking: email ---- */}
      {!has('email') && (
        <section
          className="flex flex-col gap-3 rounded-md border-2 border-indigo/25 px-4 py-4"
          data-security-section="email"
        >
          <h3 className="text-body font-black text-ink">{fa.auth.emailLinkTitle}</h3>
          <p className="text-small leading-relaxed text-ink-soft">
            {data.featureState.email ? fa.auth.emailLinkBody : fa.auth.emailNotConfigured}
          </p>
          {data.featureState.email && (
            <form
              noValidate
              className="flex flex-col gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void (codeSent ? verifyLinkCode() : requestLinkCode());
              }}
            >
              <AuthField
                label={fa.auth.emailOptionalLabel}
                latin
                required
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                error={emailFieldError ?? undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailFieldError) setEmailFieldError(null);
                }}
              />
              {codeSent ? (
                <>
                  <AuthField
                    label={fa.auth.recoverEmailCodeLabel}
                    latin
                    required
                    inputMode="numeric"
                    pattern="\d{6}"
                    autoComplete="one-time-code"
                    placeholder={fa.auth.recoverEmailCodePlaceholder}
                    value={code}
                    error={codeFieldError ?? undefined}
                    onChange={(e) => {
                      setCode(e.target.value);
                      if (codeFieldError) setCodeFieldError(null);
                      if (codeCopied !== 'idle') setCodeCopied('idle');
                    }}
                  />
                  <div className="flex items-center gap-2" data-otp-copy-row>
                    <button
                      type="button"
                      onClick={() => void copyCode()}
                      disabled={busy('email-verify')}
                      className="cursor-pointer rounded-sm text-caption font-bold text-ai underline decoration-2 underline-offset-4 transition-colors hover:text-ai-deep focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-shu disabled:opacity-50"
                    >
                      {fa.settings.otpCopyCode}
                    </button>
                    {codeCopied === 'copied' ? (
                      <span role="status" className="text-caption font-bold text-success">
                        {fa.settings.otpCopyDone}
                      </span>
                    ) : null}
                    {codeCopied === 'manual' ? (
                      <span role="status" className="text-caption text-ink-soft">
                        {fa.settings.otpCopyManual}
                      </span>
                    ) : null}
                  </div>
                </>
              ) : null}
              <Button
                type="submit"
                size="sm"
                className="self-start"
                loading={busy(codeSent ? 'email-verify' : 'email-code')}
              >
                {codeSent ? 'تأیید و اتصال' : fa.auth.emailLinkCta}
              </Button>
            </form>
          )}
        </section>
      )}

      {/* ---- linking: google ---- */}
      {!has('google') && (
        <section
          className="flex flex-col gap-3 rounded-md border-2 border-indigo/25 px-4 py-4"
          data-security-section="google"
        >
          <h3 className="text-body font-black text-ink">{fa.auth.googleLinkTitle}</h3>
          <p className="text-small leading-relaxed text-ink-soft">
            {data.featureState.google ? fa.auth.googleLinkBody : fa.auth.googleUnconfigured}
          </p>
          {data.featureState.google && (
            <a
              href="/api/auth/google/start?purpose=link&redirectTo=/settings/security"
              className="self-start rounded-md border-2 border-indigo bg-card px-4 py-2 text-small font-bold text-ink transition-colors hover:bg-indigo-wash"
            >
              {fa.auth.googleLinkCta}
            </a>
          )}
        </section>
      )}

      {/* ---- devices ---- */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lead font-black text-ink">{fa.auth.devicesTitle}</h2>
        <div className="flex flex-col gap-2">
          {data.sessions.map((s) => (
            <div
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-md border-2 border-indigo/25 bg-surface-warm px-3 py-2.5"
            >
              <span className="inline-flex items-center gap-2 text-small font-bold text-ink">
                <Laptop aria-hidden className="size-4 text-indigo" />
                {s.deviceLabel ?? '—'}
                {s.current ? (
                  <span className="rounded-full bg-indigo/10 px-2 py-0.5 text-micro font-black text-indigo">
                    {fa.auth.deviceCurrent}
                  </span>
                ) : null}
              </span>
              <span className="text-caption text-ink-soft">
                {fa.auth.deviceLastSeen(faDate(s.lastSeenAt))} · {PROVIDER_LABEL[s.method ?? ''] ?? '—'}
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => void logout(false)} loading={busy('logout')}>
            {fa.auth.logout}
          </Button>
          <Button variant="outline" size="sm" onClick={() => void logout(true)} loading={busy('logout-all')}>
            {fa.auth.logoutAll}
          </Button>
        </div>
      </section>
    </div>
  );
}
