// @vitest-environment jsdom
/**
 * FINAL-QUALITY CP-1 — the account door law.
 *
 * The bug (reproduced live): the journey map rendered SiteNav WITHOUT the
 * resolved account door, so a signed-in learner saw the GUEST login icon
 * right after completing a station — and read it as «از حساب خارج شدم».
 *
 * The law under test:
 *  1. SiteNav resolves the door ITSELF whenever the page didn't pass one —
 *     no page can ever show a guest door for a signed-in learner by mistake.
 *  2. The icon tells the truth: the login icon ONLY for the login door; the
 *     person icon for every authenticated account door.
 *  3. The settings gear is reachable from the header at EVERY size (mobile
 *     previously had no settings door at all).
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { render } from '@testing-library/react';

import { SiteNav } from '@/components/site-nav';

describe('SiteNav — the account door law (CP-1)', () => {
  it('resolves the door itself when the page passed none (no guest icon for a signed-in surface)', async () => {
    // outside a request scope resolveAccountDoor degrades honestly to the
    // login door — the point: it never crashes and never omits the door.
    const element = await SiteNav({ active: 'learn' });
    const { container, getByRole } = render(element);
    const account = getByRole('link', { name: 'ورود' });
    expect(account.getAttribute('href')).toBe('/auth/login');
    expect(container.querySelector('[data-site-nav-bottom]')).toBeTruthy();
  });

  it('the authenticated door renders the person icon and the account target', async () => {
    const element = await SiteNav({ active: 'learn', accountHref: '/settings/security', accountLabel: 'حساب' });
    const { getByRole } = render(element);
    const account = getByRole('link', { name: 'حساب' });
    expect(account.getAttribute('href')).toBe('/settings/security');
  });

  it('the settings gear is visible at every size (mobile has a header settings door)', async () => {
    const element = await SiteNav({ active: 'learn' });
    const { getAllByRole } = render(element);
    const gear = getAllByRole('link', { name: 'تنظیمات' }).find(
      (el) => el.getAttribute('href') === '/settings',
    ) as HTMLAnchorElement;
    expect(gear).toBeTruthy();
    // the old law hid the gear behind `hidden … md:flex` — mobile had nothing
    expect(gear.className).not.toContain('hidden');
    expect(gear.className).toContain('flex');
  });

  it('the structural law: SiteNav awaits its own door resolution (no page can forget it)', () => {
    const source = readFileSync('src/components/site-nav.tsx', 'utf8');
    expect(source).toContain('await resolveAccountDoor()');
    // the login icon is decided by the RESOLVED target, never by prop presence
    expect(source).toContain("href === '/auth/login' ? LogIn : UserRound");
  });
});
