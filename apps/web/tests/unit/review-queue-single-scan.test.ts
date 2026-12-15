/**
 * REVIEW-STABILITY (owner mission 2026-12-09 §1) — the ONE-SCAN queue.
 *
 * The pages and queue routes previously swept the cards table FOUR times per
 * render (the reconcile's own queue + an explicit second queue + countDue's
 * re-scan + the stats read) and the badge count was CAPPED at 50. The fix is
 * `listDueQueueWithCount` — ONE scan feeding the queue, the TRUE (uncapped)
 * due count, and the vocab facet preferences. These tests pin:
 *  1. queue/count EQUIVALENCE — the entries and the count come from the exact
 *     same due-filter pass (queue ⊑ count, same ordering contract);
 *  2. the count is UNCAPPED — 60 due slices with limit 50 still count 60;
 *  3. the vocab preferences ride the SAME scan — a parked writing facet is
 *     excluded from BOTH the queue and the count (the honest opt-out).
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { getKanaSrsStore, getVocabSrsStore } from '@/lib/poc/stores';
import { KANA_ITEMS } from '@/modules/curriculum/content/kana-items';

const USER = '01a257ab-1d4e-4a2a-8c1b-000000000002';
const NOW = new Date('2026-12-09T10:00:00.000Z');

function resetStores() {
  for (const s of [getKanaSrsStore(), getVocabSrsStore()]) {
    (s as unknown as { reset?: () => void }).reset?.();
  }
}

describe('review-queue-single-scan — listDueQueueWithCount', () => {
  beforeEach(resetStores);

  it('§1 — queue/count equivalence: the entries and the count share ONE due-filter pass', async () => {
    const store = getKanaSrsStore();
    const ids = KANA_ITEMS.slice(0, 12).map((k) => k.kanaId);
    await store.enroll(USER, ids, 'stn-probe', NOW);
    /* ONE entry per kana per due occasion (2026-12-14): 12 due kana = 12
     * queue entries — the served method is not a separate turn. The queue
     * keeps its limit; the count does NOT. */
    const { entries, dueCount } = await store.listDueQueueWithCount(USER, NOW, 5);
    const queue = await store.listDueQueue(USER, NOW, 5);
    expect(entries).toEqual(queue); // the same builder over the same scan
    expect(entries.length).toBe(5); // the queue keeps its limit…
    expect(dueCount).toBe(12); // …the count does NOT (12 kana due)
    expect(dueCount).toBeGreaterThanOrEqual(entries.length);
  });

  it('§2 — the count is UNCAPPED: 60 due slices with limit 50 still count 60', async () => {
    const store = getKanaSrsStore();
    const ids = KANA_ITEMS.slice(0, 60).map((k) => k.kanaId);
    expect(ids.length).toBe(60);
    await store.enroll(USER, ids, 'stn-probe', NOW);
    const { dueCount } = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(dueCount).toBe(60); // the old countDue capped at 50 — never again
  });

  it('§3 — the vocab prefs ride the SAME scan: a parked writing facet leaves queue AND count', async () => {
    const store = getVocabSrsStore();
    await store.enroll(USER, ['voc-watashi', 'voc-iranjin'], 'stn-probe', NOW);
    const now = new Date(NOW.getTime());
    const withWriting = await store.listDueQueueWithCount(USER, now, 50);
    expect(withWriting.writingEnabled).toBe(true);
    expect(withWriting.entries).toHaveLength(2); // one method per word
    expect(withWriting.dueCount).toBe(2); // two PRIMARY words

    // park writing (the honest opt-out) — the SAME scan reports the pref AND
    // applies it in one pass; the PRIMARY word count is unchanged (a parked
    // method removes a method from the valid set, never a review item).
    await store.setWritingEnabled(USER, false, now);
    const parked = await store.listDueQueueWithCount(USER, now, 50);
    expect(parked.writingEnabled).toBe(false);
    expect(parked.entries.some((e) => e.facet === 'writing')).toBe(false);
    expect(parked.entries.length).toBe(2); // still one entry per word
    expect(parked.dueCount).toBe(2); // still two words
    // and countDue agrees with the scan (no divergent counter anywhere)
    expect(await store.countDue(USER, now)).toBe(parked.dueCount);
  });
});
