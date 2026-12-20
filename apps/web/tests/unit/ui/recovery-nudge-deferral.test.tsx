// @vitest-environment jsdom
/**
 * HANASO — the recovery-nudge card's DEFERRAL LAW (OWNER UI/UX PASS CP-U2,
 * 2026-12-20).
 *
 * The owner's order: «بعداً یادآوری کن» must defer the nudge TEMPORARILY —
 * the dismissal never marks recovery active (that is the server-side
 * hasRecoveryMethod check alone) and never silences the warning forever
 * (a 7-day TTL returns it weekly until a recovery method is real).
 */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { RecoveryNudgeCard } from '@/components/auth/recovery-nudge-card';

const DISMISS_KEY = 'hanaso_recovery_nudge_dismissed_v2';
const TTL = 7 * 24 * 3600 * 1000;

beforeEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();
});

afterEach(() => {
  cleanup();
});

describe('RecoveryNudgeCard — the deferral law', () => {
  it('renders the COMPACT nudge with the owner-ordered exact copy', async () => {
    render(<RecoveryNudgeCard />);
    await waitFor(() => expect(screen.getByRole('alert')).toBeTruthy());
    expect(screen.getByText('راه بازیابی حساب را فعال کن')).toBeTruthy();
    expect(screen.getByText('با فراموشی رمز و بدون راه بازیابی، حساب از دست می‌رود.')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'فعال‌کردن راه بازیابی' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'بعداً یادآوری کن' })).toBeTruthy();
  });

  it('«بعداً یادآوری کن» defers for THIS browser (a timestamp, not a flag)', async () => {
    render(<RecoveryNudgeCard />);
    await waitFor(() => expect(screen.getByRole('alert')).toBeTruthy());
    fireEvent.click(screen.getByRole('button', { name: 'بعداً یادآوری کن' }));
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
    const stored = window.localStorage.getItem(DISMISS_KEY);
    expect(stored).toBeTruthy();
    expect(Number(stored)).toBeGreaterThan(0); // the dismissal TIME
  });

  it('a deferral inside the 7-day window persists across remount (refresh)', async () => {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now() - 1000)); // deferred 1s ago
    const { unmount } = render(<RecoveryNudgeCard />);
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
    unmount();
    render(<RecoveryNudgeCard />);
    await new Promise((r) => setTimeout(r, 30));
    expect(screen.queryByRole('alert')).toBeNull(); // still deferred after the remount
  });

  it('the deferral EXPIRES after 7 days — the security nudge honestly returns', async () => {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now() - TTL - 1000)); // a week + 1s ago
    render(<RecoveryNudgeCard />);
    await waitFor(() => expect(screen.getByRole('alert')).toBeTruthy());
  });

  it('the legacy v1 forever-flag no longer silences (expired by design)', async () => {
    window.localStorage.setItem('hanaso_recovery_nudge_dismissed_v1', '1');
    render(<RecoveryNudgeCard />);
    await waitFor(() => expect(screen.getByRole('alert')).toBeTruthy());
  });

  it('storage denied → the warning still shows (never silently hidden)', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    render(<RecoveryNudgeCard />);
    // the deferred state resolves false (the throw is caught) → the alert renders
    await waitFor(() => expect(screen.getByRole('alert')).toBeTruthy());
  });

  it('deferral NEVER writes any server state (client-only localStorage)', async () => {
    render(<RecoveryNudgeCard />);
    await waitFor(() => expect(screen.getByRole('alert')).toBeTruthy());
    fireEvent.click(screen.getByRole('button', { name: 'بعداً یادآوری کن' }));
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
    // nothing but the local key was written
    expect(window.localStorage.length).toBe(1);
    expect(window.localStorage.getItem(DISMISS_KEY)).toBeTruthy();
  });
});
