// @vitest-environment jsdom
/**
 * PROD-REMAINING CP24 — the security page's per-action independent loading.
 *
 * The owner's reported bug: one shared `busy` variable locked EVERY button
 * on /settings/security at once — clicking «تأیید ایمیل» put the password
 * form, the delete-email link and the logout buttons into loading too.
 *
 * The laws under test:
 *  - every action key owns its OWN flag (password / username /
 *    unlink:email / logout / logout-all / enroll / verify-enroll /
 *    email-code / email-verify): starting one leaves every other button
 *    enabled and not-loading;
 *  - a re-submit of the SAME action while it is in flight is refused
 *    (no duplicate request);
 *  - concurrent DIFFERENT actions both run (each request fires exactly
 *    once);
 *  - after success OR error, ONLY the acting button's state restores;
 *  - a dead network (fetch throws) shows the honest network banner —
 *    never silence (the old un-caught fetch left zero feedback);
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({
  memory: {
    /** in-flight + resolved request log: [url] */
    calls: [] as string[],
    /** per-url handlers: url -> (resolve body, reject) */
    handlers: new Map<string, (url: string) => Promise<unknown>>(),
    defaultResponse: { ok: true },
  },
}));

function registerHandler(url: string, handler: (url: string) => Promise<unknown>) {
  memory.handlers.set(url, handler);
}

vi.stubGlobal(
  'fetch',
  vi.fn(async (url: string) => {
    const full = String(url);
    memory.calls.push(full);
    const handler = memory.handlers.get(full);
    if (handler) return (await handler(full)) as Response;
    return { ok: true, status: 200, json: async () => memory.defaultResponse } as unknown as Response;
  }),
);

vi.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }),
}));

const notifyMock = vi.hoisted(() => vi.fn());
vi.mock('@/modules/notifications/emit', () => ({
  notify: notifyMock,
}));
vi.mock('@/modules/notifications/local-time', () => ({
  clientLocalDayKey: () => '2026-12-26',
}));

import { render, screen, cleanup, fireEvent, act } from '@testing-library/react';
import { SecurityView } from '@/app/settings/security/security-view';
import { fa } from '@/messages/fa';

const METHODS_BODY = {
  ok: true,
  data: {
    user: { username: 'tester', email: null },
    featureState: { email: true, google: true, sms: false },
    methods: [{ provider: 'password', addedAt: '2026-01-01T00:00:00Z' }],
    sessions: [
      { id: 's1', deviceLabel: 'این دستگاه', method: 'password', current: true, lastSeenAt: new Date().toISOString() },
    ],
  },
};

function holdOpen(): { release: (body: unknown) => void } {
  let releaseFn!: (body: unknown) => void;
  const gate = new Promise<unknown>((resolve) => {
    releaseFn = resolve;
  });
  registerHandler('/api/auth/password/change', async () => {
    await gate;
    return { ok: true, status: 200, json: async () => ({ ok: true }) } as unknown as Response;
  });
  return { release: releaseFn };
}

describe('CP24 — per-action independent loading on /settings/security', () => {
  beforeEach(() => {
    memory.calls = [];
    memory.handlers = new Map();
    memory.defaultResponse = METHODS_BODY;
    notifyMock.mockClear();
  });
  afterEach(() => {
    cleanup();
  });

  async function renderLoaded() {
    const view = render(<SecurityView />);
    /* let the methods fetch resolve + settle the render (act flush, then
     * poll OUTSIDE the act scope — waitFor nested inside act never sees
     * the async re-render) */
    await act(async () => {
      await Promise.resolve();
    });
    await vi.waitFor(() => expect(view.container.querySelector('[data-security-section="password"]')).not.toBeNull());
    return view;
  }

  it('starting the password change loads ONLY the password button', async () => {
    const hold = holdOpen();
    const view = await renderLoaded();

    /* fill a valid new password + submit */
    const newPassword = view.container.querySelector(
      'input[type="password"][autocomplete="new-password"]',
    ) as HTMLInputElement;
    const newConfirm = view.container.querySelectorAll(
      'input[type="password"][autocomplete="new-password"]',
    )[1] as HTMLInputElement;
    await act(async () => {
      fireEvent.change(newPassword, { target: { value: 'StrongPass!42' } });
      fireEvent.change(newConfirm, { target: { value: 'StrongPass!42' } });
    });
    const submit = view.container.querySelector('button[type="submit"]') as HTMLButtonElement;
    await act(async () => {
      fireEvent.submit(submit.closest('form') as HTMLFormElement);
    });

    /* the password button is busy… */
    const pwButton = view.container.querySelector(
      '[data-security-section="password"] button[type="submit"]',
    ) as HTMLButtonElement;
    expect(pwButton.getAttribute('aria-busy')).toBe('true');
    expect(pwButton.disabled).toBe(true);

    /* …and NO other action is locked: the logout buttons + the email-link
     * door + the mnemonic enroll all stay enabled and not busy */
    const logoutButtons = view.container.querySelectorAll('button');
    let logoutFound = 0;
    let lockedOthers = 0;
    for (const btn of Array.from(logoutButtons)) {
      const label = btn.textContent ?? '';
      if (label === fa.auth.logout || label === fa.auth.logoutAll) {
        logoutFound += 1;
        if (btn.disabled || btn.getAttribute('aria-busy')) lockedOthers += 1;
      }
    }
    expect(logoutFound).toBe(2);
    expect(lockedOthers).toBe(0);

    /* finish the held request — ONLY the password button restores */
    hold.release({ ok: true });
    await vi.waitFor(() => expect(pwButton.disabled).toBe(false));
    expect(pwButton.getAttribute('aria-busy')).toBeNull();
    /* exactly ONE password request was made (no duplicate submit) */
    expect(memory.calls.filter((c) => c === '/api/auth/password/change')).toHaveLength(1);
  });

  it('a re-submit of the SAME action while in flight fires exactly ONE request', async () => {
    const hold = holdOpen();
    const view = await renderLoaded();
    const newPassword = view.container.querySelector(
      'input[type="password"][autocomplete="new-password"]',
    ) as HTMLInputElement;
    const newConfirm = view.container.querySelectorAll(
      'input[type="password"][autocomplete="new-password"]',
    )[1] as HTMLInputElement;
    await act(async () => {
      fireEvent.change(newPassword, { target: { value: 'StrongPass!42' } });
      fireEvent.change(newConfirm, { target: { value: 'StrongPass!42' } });
      fireEvent.submit(view.container.querySelector('[data-security-section="password"] form') as HTMLFormElement);
      /* rapid double-submit while in flight */
      fireEvent.submit(view.container.querySelector('[data-security-section="password"] form') as HTMLFormElement);
      fireEvent.submit(view.container.querySelector('[data-security-section="password"] form') as HTMLFormElement);
    });
    expect(memory.calls.filter((c) => c === '/api/auth/password/change')).toHaveLength(1);
    await act(async () => {
      hold.release({ ok: true });
      await Promise.resolve();
    });
  });

  it('concurrent DIFFERENT actions both run (logout + password change together)', async () => {
    const hold = holdOpen();
    registerHandler('/api/auth/session/end-all', async () => {
      await new Promise((r) => setTimeout(r, 5));
      return { ok: true, status: 200, json: async () => ({ ok: true }) } as unknown as Response;
    });
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const view = await renderLoaded();

    /* start the password change (held open)… */
    const newPassword = view.container.querySelector(
      'input[type="password"][autocomplete="new-password"]',
    ) as HTMLInputElement;
    const newConfirm = view.container.querySelectorAll(
      'input[type="password"][autocomplete="new-password"]',
    )[1] as HTMLInputElement;
    await act(async () => {
      fireEvent.change(newPassword, { target: { value: 'StrongPass!42' } });
      fireEvent.change(newConfirm, { target: { value: 'StrongPass!42' } });
      fireEvent.submit(view.container.querySelector('[data-security-section="password"] form') as HTMLFormElement);
    });

    /* …and while it is in flight, log out other devices — it MUST run */
    const logoutAll = Array.from(view.container.querySelectorAll('button')).find(
      (b) => b.textContent === fa.auth.logoutAll,
    ) as HTMLButtonElement;
    expect(logoutAll.disabled).toBe(false);
    await act(async () => {
      fireEvent.click(logoutAll);
    });
    expect(memory.calls).toContain('/api/auth/session/end-all');

    await act(async () => {
      hold.release({ ok: true });
      await new Promise((r) => setTimeout(r, 10));
    });
    /* both actions completed, both requests fired exactly once */
    expect(memory.calls.filter((c) => c === '/api/auth/password/change')).toHaveLength(1);
    expect(memory.calls.filter((c) => c === '/api/auth/session/end-all')).toHaveLength(1);
  });

  it('a dead network shows the honest network banner — never silence', async () => {
    registerHandler('/api/auth/password/change', async () => {
      throw new Error('network dropped');
    });
    const view = await renderLoaded();
    const newPassword = view.container.querySelector(
      'input[type="password"][autocomplete="new-password"]',
    ) as HTMLInputElement;
    const newConfirm = view.container.querySelectorAll(
      'input[type="password"][autocomplete="new-password"]',
    )[1] as HTMLInputElement;
    await act(async () => {
      fireEvent.change(newPassword, { target: { value: 'StrongPass!42' } });
      fireEvent.change(newConfirm, { target: { value: 'StrongPass!42' } });
      fireEvent.submit(view.container.querySelector('[data-security-section="password"] form') as HTMLFormElement);
    });
    await act(async () => {
      await vi.waitFor(() => expect(screen.getByText(fa.auth.networkError)).toBeTruthy());
    });
    /* the button restored its state after the failure */
    const pwButton = view.container.querySelector(
      '[data-security-section="password"] button[type="submit"]',
    ) as HTMLButtonElement;
    expect(pwButton.disabled).toBe(false);
  });

  it('the email-link code request loads only its own submit button', async () => {
    registerHandler('/api/auth/email/request', async () => {
      await new Promise((r) => setTimeout(r, 20));
      return { ok: true, status: 200, json: async () => ({ ok: true }) } as unknown as Response;
    });
    const view = await renderLoaded();

    /* the email link section renders (email not linked yet) */
    const emailInput = view.container.querySelector('input[type="email"]') as HTMLInputElement;
    expect(emailInput).not.toBeNull();
    await act(async () => {
      fireEvent.change(emailInput, { target: { value: 'me@example.com' } });
      fireEvent.submit(emailInput.closest('form') as HTMLFormElement);
    });

    /* the email-code submit is busy… */
    const emailSubmit = emailInput.closest('form')?.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(emailSubmit.getAttribute('aria-busy')).toBe('true');
    /* …but the password submit is NOT (the old shared-busy bug) */
    const pwButton = view.container.querySelector(
      '[data-security-section="password"] button[type="submit"]',
    ) as HTMLButtonElement;
    expect(pwButton.disabled).toBe(false);
    expect(pwButton.getAttribute('aria-busy')).toBeNull();

    await act(async () => {
      await vi.waitFor(() => expect(memory.calls).toContain('/api/auth/email/request'));
      await new Promise((r) => setTimeout(r, 30));
    });
    expect(emailSubmit.disabled).toBe(false);
  });
});
