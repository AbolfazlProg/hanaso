// @vitest-environment jsdom
/**
 * PHASE-3 CP-5 — the unified toast door, copy/share, the report form and
 * back-to-top.
 *
 *  - notify dedupes (the same kind+message reuses its id) and only real
 *    reversals get an undo;
 *  - copy falls back to execCommand when the clipboard API is missing;
 *  - the share sheet is preferred when available, the clipboard otherwise;
 *  - the report form sends the description + the page, and the technical
 *    context ONLY with the learner's explicit consent;
 *  - back-to-top appears after real scrolling.
 */
import { beforeEach, describe, expect, it, vi, afterEach } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';

const { success, error, warning, infoToast, plainToast, dismiss } = vi.hoisted(() => ({
  success: vi.fn(),
  error: vi.fn(),
  warning: vi.fn(),
  infoToast: vi.fn(),
  plainToast: vi.fn(),
  dismiss: vi.fn(),
}));
vi.mock('sonner', () => ({
  toast: Object.assign(plainToast, { success, error, warning, info: infoToast, dismiss }),
}));

import { notify, notifyUndo } from '@/lib/toast';
import { copyText, shareContent } from '@/lib/share';
import { ReportBug, REPORT_OPEN_EVENT } from '@/components/report-bug';
import { BackToTop } from '@/components/back-to-top';

describe('the unified toast door', () => {
  beforeEach(() => {
    success.mockClear();
    plainToast.mockClear();
    dismiss.mockClear();
  });
  afterEach(() => cleanup());

  it('routes kinds to their sonner level with a stable dedupe id', () => {
    const id = notify('success', 'ذخیره شد.');
    expect(success).toHaveBeenCalledWith('ذخیره شد.', expect.objectContaining({ id }));
    /* the same message again → the SAME id (sonner replaces, never stacks) */
    const again = notify('success', 'ذخرو شد.'.slice(0, 0) + 'ذخیره شد.');
    expect(again).toBe(id);
  });

  it('an undo toast carries a REAL action that runs the caller reversal', () => {
    const undo = vi.fn();
    notifyUndo('حالت نمایش عوض شد.', 'بازگردانی', undo);
    expect(plainToast).toHaveBeenCalledWith(
      'حالت نمایش عوض شد.',
      expect.objectContaining({
        action: expect.objectContaining({ label: 'بازگردانی', onClick: expect.any(Function) }),
      }),
    );
    const action = (plainToast.mock.calls[0] as unknown[])[1] as { action: { onClick: () => void } };
    action.action.onClick();
    expect(undo).toHaveBeenCalled();
  });
});

describe('copy / share', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true, writable: true });
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true, writable: true });
  });

  it('copies with the clipboard API when available', async () => {
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true, writable: true });
    expect(await copyText('私（わたし） — من')).toBe(true);
    expect(writeText).toHaveBeenCalledWith('私（わたし） — من');
  });

  it('falls back to execCommand when the clipboard API is missing', async () => {
    const select = vi.fn();
    const exec = vi.fn(() => true);
    HTMLTextAreaElement.prototype.select = select;
    document.execCommand = exec as unknown as typeof document.execCommand;
    expect(await copyText('テスト')).toBe(true);
    expect(exec).toHaveBeenCalledWith('copy');
  });

  it('prefers the OS share sheet when supported; copies otherwise', async () => {
    const share = vi.fn(async () => undefined);
    Object.defineProperty(navigator, 'share', { value: share, configurable: true, writable: true });
    expect(await shareContent({ title: '私', text: '私 — من' })).toBe('shared');
    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true, writable: true });
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true, writable: true });
    expect(await shareContent({ title: '私', text: '私 — من' })).toBe('copied');
    expect(writeText).toHaveBeenCalled();
  });
});

describe('the report form', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.dataset.theme = 'light';
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('sends the page + description, and the tech context ONLY with consent', async () => {
    const post = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    vi.stubGlobal('fetch', post);
    render(<ReportBug />);
    window.dispatchEvent(new CustomEvent(REPORT_OPEN_EVENT));
    await waitFor(() => expect(document.querySelector('[data-report-bug-form]')).toBeTruthy());

    const inputs = [...document.querySelectorAll('[data-report-bug-form] input')];
    const pageInput = inputs.find((i) => (i as HTMLInputElement).type === 'text') as HTMLInputElement;
    const description = document.querySelector('[data-report-bug-form] textarea') as HTMLTextAreaElement;
    expect(pageInput.value).toBe('/'); // the current page prefilled
    fireEvent.change(description, { target: { value: 'دکمهٔ مرور کار نمی‌کند' } });
    const submit = [...document.querySelectorAll('[data-report-bug-form] button')].find((b) =>
      b.textContent?.includes('ارسال گزارش'),
    ) as HTMLButtonElement;
    fireEvent.click(submit);

    await waitFor(() => expect(post).toHaveBeenCalledTimes(1));
    let body: Record<string, unknown> = JSON.parse(
      String((post.mock.calls[0] as unknown[])[1] && ((post.mock.calls[0] as unknown[])[1] as { body: string }).body),
    ) as Record<string, unknown>;
    expect(body.page).toBe('/');
    expect(body.description).toBe('دکمهٔ مرور کار نمی‌کند');
    expect(body.tech).toBeUndefined(); // NO consent → no technical data leaves

    /* with consent, the bounded allow-list rides along */
    const checkbox = inputs.find((i) => (i as HTMLInputElement).type === 'checkbox') as HTMLInputElement;
    fireEvent.click(checkbox);
    fireEvent.change(description, { target: { value: 'دکمهٔ مرور کار نمی‌کند' } });
    fireEvent.click(submit);
    await waitFor(() => expect(post).toHaveBeenCalledTimes(2));
    body = JSON.parse(((post.mock.calls[1] as unknown[])[1] as { body: string }).body) as Record<string, unknown>;
    const tech = body.tech as { theme?: string } | undefined;
    expect(tech).toBeTruthy();
    expect(tech?.theme).toBe('light');
    expect(
      Object.keys(tech ?? {}).every((key) =>
        ['version', 'env', 'browser', 'viewport', 'theme', 'fontScale', 'reducedMotion'].includes(key),
      ),
    ).toBe(true);
  });
});

describe('back to top', () => {
  afterEach(() => cleanup());

  it('appears only after real scrolling', async () => {
    const { container } = render(<BackToTop />);
    expect(container.querySelector('[data-back-to-top]')).toBeNull();
    Object.defineProperty(window, 'scrollY', { value: 900, configurable: true, writable: true });
    window.dispatchEvent(new Event('scroll'));
    await waitFor(() => expect(container.querySelector('[data-back-to-top]')).toBeTruthy());
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
    window.dispatchEvent(new Event('scroll'));
    await waitFor(() => expect(container.querySelector('[data-back-to-top]')).toBeNull());
  });
});
