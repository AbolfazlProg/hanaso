/**
 * HANASO — Chapter access tests (TASK-LEARNING-07 Wave 3 — Issue #94 residual).
 *
 * chapterAccessStatus (modules/curriculum/server) is the ONE computation behind
 * every page-level chapter gate: /learn index, the journey map, and (Wave 3) the
 * station + anchor-dialogue deep links. These tests pin its contract over the
 * real bundled chapters with the DEV-ONLY in-memory progress store (DATABASE_URL
 * neutralized by the unit vitest config):
 * - no declared prerequisite → always unlocked (the kana foundation chapter);
 * - prerequisite declared → locked until that chapter's gate reads `understood`
 *   (started / stations_complete are NOT enough — only DD-048's «فهمیدم» opens it);
 * - `understood` → unlocked.
 */
import { describe, expect, it } from 'vitest';
import { getChapter } from '@/modules/curriculum/content';
import { chapterAccessStatus } from '@/modules/curriculum/server';
import { getChapterProgressStore, getStationProgressStore } from '@/lib/poc/stores';
import { POC_DEFAULT_USER_ID } from '@/lib/poc/principal';

describe('chapterAccessStatus — the chapter soft lock (#94 / DD-117/120)', () => {
  it('a chapter without a declared prerequisite is always unlocked', async () => {
    const access = await chapterAccessStatus(getChapter('kana-foundation-01')!, POC_DEFAULT_USER_ID);
    expect(access.locked).toBe(false);
    expect(access.prerequisiteSlug).toBeNull();
    expect(access.prerequisiteTitleFa).toBeNull();
  });

  it('the conversation chapter stays locked while the kana gate is not understood', async () => {
    // no chapter progress recorded → locked, and the notice can name the prereq
    const access = await chapterAccessStatus(getChapter('first-meeting-01')!, POC_DEFAULT_USER_ID);
    expect(access.locked).toBe(true);
    expect(access.prerequisiteSlug).toBe('kana-foundation-01');
    expect(access.prerequisiteTitleFa).toBe(getChapter('kana-foundation-01')!.titleFa);
  });

  it('FINAL-QUALITY CP-4: CORE stations completed unlocks the chapter even without a passed gate (the gate is diagnostic)', async () => {
    const store = getChapterProgressStore();
    await store.upsert(POC_DEFAULT_USER_ID, 'kana-foundation-01', {
      status: 'stations_complete',
      bestWeighted: null,
      bestMeasures: null,
      remediationCount: 0,
    });
    const stationStore = getStationProgressStore();
    const core = getChapter('kana-foundation-01')!.stations.filter((st) => st.core);
    for (const st of core) {
      await stationStore.upsert(POC_DEFAULT_USER_ID, st.slug, {
        stationSlug: st.slug,
        status: 'completed',
        bestScore: 1,
        attemptCount: 1,
        currentBlock: null,
      });
    }
    const access = await chapterAccessStatus(getChapter('first-meeting-01')!, POC_DEFAULT_USER_ID);
    expect(access.locked).toBe(false);
  });

  it('FINAL-QUALITY CP-4: an INCOMPLETE core path still locks (honest gate)', async () => {
    const stationStore = getStationProgressStore();
    const core = getChapter('kana-foundation-01')!.stations.filter((st) => st.core);
    for (const st of core.slice(0, core.length - 1)) {
      await stationStore.upsert(POC_DEFAULT_USER_ID, st.slug, {
        stationSlug: st.slug,
        status: 'completed',
        bestScore: 1,
        attemptCount: 1,
        currentBlock: null,
      });
    }
    await stationStore.upsert(POC_DEFAULT_USER_ID, core[core.length - 1]!.slug, {
      stationSlug: core[core.length - 1]!.slug,
      status: 'in_progress',
      bestScore: null,
      attemptCount: 1,
      currentBlock: null,
    });
    const access = await chapterAccessStatus(getChapter('first-meeting-01')!, POC_DEFAULT_USER_ID);
    expect(access.locked).toBe(true);
  });

  it('passing the prerequisite gate (understood — DD-048) unlocks the chapter', async () => {
    const store = getChapterProgressStore();
    await store.upsert(POC_DEFAULT_USER_ID, 'kana-foundation-01', {
      status: 'understood',
      bestWeighted: 0.95,
      bestMeasures: null,
      remediationCount: 0,
    });
    const access = await chapterAccessStatus(getChapter('first-meeting-01')!, POC_DEFAULT_USER_ID);
    expect(access.locked).toBe(false);
    expect(access.prerequisiteSlug).toBeNull(); // unlocked — no lock reason to name
  });
});
