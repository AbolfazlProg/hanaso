/**
 * HANASO — OWNER ADMIN PANEL announcements/support unit tests (2026-12-27).
 *
 * The pure law surface (SQL paths live in the integration suite):
 *  - announcement input validation: title/body lengths, the four audiences,
 *    bounded uuid-only 'selected' lists;
 *  - schedule timing guards are pinned at the route level (future-only).
 */
import { describe, expect, it } from 'vitest';

import { validAnnouncementInput } from '@/modules/admin/services/announcements';

const UUID = '33333333-3333-4333-8333-333333333333';

describe('announcement input validation', () => {
  it('accepts a valid notice with each audience kind', () => {
    for (const audience of ['all', 'active', 'inactive'] as const) {
      const result = validAnnouncementInput({ title: 'اطلاعیه', body: 'متن اطلاعیهٔ آزمایشی', audience });
      expect(result.ok).toBe(true);
    }
  });

  it('title: 3..80 chars after trim; body: 3..500', () => {
    expect(validAnnouncementInput({ title: 'ab', body: 'متن معتبر', audience: 'all' }).ok).toBe(false);
    expect(validAnnouncementInput({ title: 'x'.repeat(81), body: 'متن معتبر', audience: 'all' }).ok).toBe(false);
    expect(validAnnouncementInput({ title: 'عنوان', body: 'ab', audience: 'all' }).ok).toBe(false);
    expect(validAnnouncementInput({ title: 'عنوان', body: 'y'.repeat(501), audience: 'all' }).ok).toBe(false);
    expect(validAnnouncementInput({ title: '  عنوان  ', body: '  متن  ', audience: 'all' }).ok).toBe(true);
  });

  it('unknown audience rejected; selected requires bounded valid uuids', () => {
    expect(validAnnouncementInput({ title: 'عنوان', body: 'متن', audience: 'everyone' }).ok).toBe(false);
    expect(validAnnouncementInput({ title: 'عنوان', body: 'متن', audience: 'selected' }).ok).toBe(false); // no ids
    const ok = validAnnouncementInput({ title: 'عنوان', body: 'متن', audience: 'selected', audienceUserIds: [UUID] });
    expect(ok.ok).toBe(true);
    const junk = validAnnouncementInput({
      title: 'عنوان',
      body: 'متن',
      audience: 'selected',
      audienceUserIds: [UUID, 'not-a-uuid'],
    });
    // invalid entries are filtered; the valid one survives
    expect(junk.ok).toBe(true);
    const empty = validAnnouncementInput({
      title: 'عنوان',
      body: 'متن',
      audience: 'selected',
      audienceUserIds: ['not-a-uuid'],
    });
    expect(empty.ok).toBe(false); // nothing valid remains
    const tooMany = validAnnouncementInput({
      title: 'عنوان',
      body: 'متن',
      audience: 'selected',
      audienceUserIds: Array.from({ length: 201 }, () => UUID),
    });
    expect(tooMany.ok).toBe(false); // bounded at 200
  });

  it('non-string / missing fields never pass', () => {
    expect(validAnnouncementInput({}).ok).toBe(false);
    expect(validAnnouncementInput({ title: 42, body: 'x'.repeat(10), audience: 'all' }).ok).toBe(false);
  });
});
