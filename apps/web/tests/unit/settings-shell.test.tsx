// @vitest-environment jsdom
/**
 * FINAL-UX CP-7 — the categorized Settings shell.
 *
 *  - exactly five categories with their icons, in the owner's order;
 *  - clicking a category switches the visible panel (nothing is lost — every
 *    group's content stays in the DOM);
 *  - the desktop side-nav and the mobile chip row are the same one source.
 */
import { describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';

import { SettingsShell } from '@/app/settings/settings-shell';

vi.mock('lucide-react', () => ({
  UserRound: () => <span data-icon="user" />,
  MonitorCog: () => <span data-icon="monitor" />,
}));

const groups = [
  { id: 'account', title: 'حساب و امنیت', icon: <span data-icon="user" />, content: <p>پروفایل</p> },
  { id: 'appearance', title: 'ظاهر و دسترس‌پذیری', icon: <span data-icon="monitor" />, content: <p>تم</p> },
  { id: 'learning', title: 'یادگیری و مرور', icon: <span data-icon="book" />, content: <p>هدف</p> },
  { id: 'notifications', title: 'اعلان‌ها و یادآورها', icon: <span data-icon="bell" />, content: <p>یادآور</p> },
  { id: 'interactions', title: 'امکانات و تعاملات', icon: <span data-icon="keyboard" />, content: <p>میانبرها</p> },
];

describe('the settings shell', () => {
  it('renders the five categories in order', () => {
    const { container } = render(<SettingsShell groups={groups} />);
    const items = [...container.querySelectorAll('[data-settings-nav-item]')];
    expect(items.map((el) => el.getAttribute('data-settings-nav-item'))).toEqual([
      'account',
      'appearance',
      'learning',
      'notifications',
      'interactions',
    ]);
    expect(items[0]!.textContent).toContain('حساب و امنیت');
  });

  it('the first category is active; clicking switches the visible panel without losing the others', () => {
    const { container } = render(<SettingsShell groups={groups} />);
    expect(container.querySelector('[data-settings-panel="account"]')).toBeTruthy();
    // every group's content exists in the DOM (hidden), so nothing is lost
    expect(container.textContent).toContain('میانبرها');

    fireEvent.click(container.querySelector('[data-settings-nav-item="learning"]')!);
    expect(container.querySelector('[data-settings-panel="learning"]')).toBeTruthy();
    expect(container.querySelector('[data-settings-panel="account"]')).toBeNull();

    const hidden = container.querySelector('[hidden]');
    expect(hidden?.textContent).toContain('پروفایل'); // still there, just hidden
  });

  it('the active category is announced (aria-current)', () => {
    const { container } = render(<SettingsShell groups={groups} />);
    const active = container.querySelector('[data-settings-nav-item="account"]')!;
    expect(active.getAttribute('aria-current')).toBe('true');
    const other = container.querySelector('[data-settings-nav-item="appearance"]')!;
    expect(other.getAttribute('aria-current')).toBeNull();
    cleanup();
  });
});
