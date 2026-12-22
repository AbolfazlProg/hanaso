/**
 * PHASE-3 CP-5 — the support report on REAL PostgreSQL.
 *
 * The report row is plain (page + description + the consent-scoped technical
 * context); this spec pins the table the API writes into, plus the honest
 * empty state (a fresh learner has no reports).
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { desc, eq } from 'drizzle-orm';

import { resetDbClientForTests, getDbClient } from '@/db/client';
import { supportReports } from '../../db/schema';
import { ensureTestDatabase } from './helpers';

const USER = 'p3-report-user';

beforeAll(async () => {
  await ensureTestDatabase();
  resetDbClientForTests();
});

describe('support reports (real PostgreSQL)', () => {
  it('stores a consent-scoped report and reads it back', async () => {
    const { db } = await getDbClient();
    await db.delete(supportReports).where(eq(supportReports.userId, USER));

    await db.insert(supportReports).values({
      userId: USER,
      page: '/review/all',
      description: 'دکمهٔ خوب بعد از چند کارت کار نمی‌کند',
      tech: { version: '1.1.0-hanaso45-r01', theme: 'dark', viewport: '390x844' },
    });
    /* and one WITHOUT consent — tech stays null, nothing else leaks in */
    await db.insert(supportReports).values({
      userId: USER,
      page: '/settings',
      description: 'فونت بزرگ روی صفحهٔ تنظیمات جا نمی‌شود',
      tech: null,
    });

    const rows = await db
      .select()
      .from(supportReports)
      .where(eq(supportReports.userId, USER))
      .orderBy(desc(supportReports.createdAt));
    expect(rows).toHaveLength(2);
    expect(rows[1]?.page).toBe('/review/all');
    expect(rows[1]?.tech).toEqual({ version: '1.1.0-hanaso45-r01', theme: 'dark', viewport: '390x844' });
    expect(rows[0]?.tech).toBeNull();
    expect(rows[0]?.description).toContain('جا نمی‌شود');
  });

  it('a fresh learner has no reports (the honest empty state)', async () => {
    const { db } = await getDbClient();
    const rows = await db.select().from(supportReports).where(eq(supportReports.userId, 'p3-report-ghost'));
    expect(rows).toEqual([]);
  });
});
