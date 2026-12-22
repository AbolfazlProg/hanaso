// @vitest-environment jsdom
/**
 * FINAL-UX CP-4 — the in-home goal editor.
 *
 * The learner sets/changes the daily goal WITHOUT leaving Home: the dialog
 * shows the current value, validates 1..500, saves server-side, and a
 * successful save refreshes the server data; a failed save keeps the previous
 * value with an honest message.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';

const push = vi.fn();
const refresh = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, refresh, back: vi.fn(), forward: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
}));

import { GoalEditDialog } from '@/components/dashboard/goal-edit';

const post = vi.fn();

describe('the in-home goal dialog', () => {
  beforeEach(() => {
    post.mockReset();
    push.mockClear();
    refresh.mockClear();
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  function openDialog(variant: 'set' | 'change' = 'set') {
    const utils = render(<GoalEditDialog dailyGoal={variant === 'change' ? 5 : null} variant={variant} />);
    fireEvent.click(utils.getByRole('button', { name: variant === 'set' ? 'تنظیم هدف' : 'تغییر هدف' }));
    expect(document.querySelector('[data-goal-edit-dialog]')).toBeTruthy();
    return utils;
  }

  it('saves a preset goal, closes, and refreshes the server data', async () => {
    post.mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    vi.stubGlobal('fetch', post);
    openDialog();
    const preset = [...document.querySelectorAll('[role="radio"]')].find((r) => r.textContent === '۱۰');
    fireEvent.click(preset!);
    fireEvent.click(document.querySelector('[data-goal-edit-dialog] button.bg-indigo')!);
    await waitFor(() => expect(post).toHaveBeenCalledWith('/api/settings/prefs', expect.anything()));
    const body = JSON.parse(String(post.mock.calls[0]?.[1]?.body)) as { dailyGoal: number };
    expect(body.dailyGoal).toBe(10);
    await waitFor(() => expect(refresh).toHaveBeenCalled());
    await waitFor(() => expect(document.querySelector('[data-goal-edit-dialog]')).toBeNull());
  });

  it('shows the current value and saves a custom number', async () => {
    post.mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    vi.stubGlobal('fetch', post);
    const { getByDisplayValue } = render(<GoalEditDialog dailyGoal={12} variant="change" />);
    fireEvent.click(utils_getChangeTrigger());
    function utils_getChangeTrigger() {
      return document.querySelector('[data-goal-edit-trigger="change"]') as HTMLButtonElement;
    }
    expect(getByDisplayValue('12')).toBeTruthy(); // the current custom goal prefilled
    const input = document.querySelector('[data-goal-edit-dialog] input[type=number]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '25' } });
    fireEvent.click(document.querySelector('[data-goal-edit-dialog] button.bg-indigo')!);
    await waitFor(() => {
      const body = JSON.parse(String(post.mock.calls[0]?.[1]?.body)) as { dailyGoal: number };
      expect(body.dailyGoal).toBe(25);
    });
  });

  it('refuses an invalid custom number with the honest message (no POST)', async () => {
    post.mockClear();
    vi.stubGlobal('fetch', post);
    const { getByText } = openDialog();
    const input = document.querySelector('[data-goal-edit-dialog] input[type=number]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '900' } });
    fireEvent.click(document.querySelector('[data-goal-edit-dialog] button.bg-indigo')!);
    await waitFor(() => expect(getByText('عدد دلخواه باید عددی صحیح بین ۱ تا ۵۰۰ باشد.')).toBeTruthy());
    expect(post).not.toHaveBeenCalled();
  });

  it('a failed save keeps the previous value and shows the error', async () => {
    post.mockResolvedValue({ ok: false, status: 500, json: async () => ({ ok: false }) });
    vi.stubGlobal('fetch', post);
    const { getByText } = openDialog();
    const preset = [...document.querySelectorAll('[role="radio"]')].find((r) => r.textContent === '۵');
    fireEvent.click(preset!);
    fireEvent.click(document.querySelector('[data-goal-edit-dialog] button.bg-indigo')!);
    await waitFor(() => expect(getByText('ذخیرهٔ هدف ناموفق بود.')).toBeTruthy());
    expect(document.querySelector('[data-goal-edit-dialog]')).toBeTruthy(); // still open, value kept
    expect(refresh).not.toHaveBeenCalled();
  });

  it('cancel closes without saving', async () => {
    post.mockClear();
    vi.stubGlobal('fetch', post);
    const { getByText } = openDialog();
    fireEvent.click(getByText('انصراف'));
    await waitFor(() => expect(document.querySelector('[data-goal-edit-dialog]')).toBeNull());
    expect(post).not.toHaveBeenCalled();
  });
});
