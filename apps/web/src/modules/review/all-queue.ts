/**
 * HANASO — REVIEW ALL QUEUE (owner mission §۶, 2026-12-08): the mixed,
 * scheduler-prioritized queue across every ACTIVE review category.
 *
 * The hub's primary button must run ONE intelligent cycle over kana + vocab
 * (+ the retired legacy FSRS cards, which are a real live queue) — never a
 * naive concatenation. The build here:
 *  - pulls each category's REAL due queue from its store (the same entries
 *    the category session would serve — no separate truth);
 *  - tags every entry with its `kind` so the unified runner renders the
 *    right card and routes the grade to the right submit endpoint;
 *  - orders the merge by the REAL FSRS priority (due instant → focus →
 *    learning/relearning state), interleaving categories by due time —
 *    not by category blocks;
 *  - dedupes on the full ref key (kind + id + facet) — one slot is never
 *    served twice inside the same queue;
 *  - never invents cards: a category that is not yet live (kanji/grammar/
 *    expressions) contributes nothing, honestly.
 *
 * Category sessions stay INDEPENDENT: they read their own stores and their
 * own pinned sessions; Review All has its own pinned session table
 * (review_all_sessions, migration 0012). Grading a card through either path
 * hits the same store submit (idempotent on clientReviewId) — the FSRS
 * schedules are one truth, so neither session can corrupt the other.
 */
import { getFsrsReviewStore, getKanaSrsStore, getVocabSrsStore } from '@/lib/poc/stores';
import type { KanaSrsQueueEntry } from '@/modules/kana-srs/scheduler';
import type { VocabSrsQueueEntry } from '@/modules/vocab-srs/scheduler';
import { schedulerPriority } from './session-reconcile';

/** The kind tags of the mixed queue. Future categories join as a new tag +
 *  a resolve branch — the architecture already carries them (mission §۶:
 *  «دسته‌های آینده از معماری حذف نشوند»). */
export type ReviewAllKind = 'kana' | 'vocab' | 'legacy' | 'kanji' | 'grammar' | 'phrases';

/** A queue entry reference — persistable (review_all_sessions.queue jsonb). */
export interface ReviewAllQueueRef {
  kind: ReviewAllKind;
  /** kanaId (kana) / wordId (vocab) / itemId (legacy). */
  id: string;
  /** facet (vocab) / dimension (kana) / null (legacy one-slot cards). */
  slot: string | null;
}

/** The resolved mixed entry the runner receives. */
export interface ReviewAllQueueEntry extends ReviewAllQueueRef {
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** The underlying FSRS Card (per-button interval previews). */
  schedule?: unknown;
}

const KIND_ORDER: Record<string, number> = { kana: 0, vocab: 1, legacy: 2 };

function refKey(e: ReviewAllQueueRef): string {
  return `${e.kind}\u0000${e.id}\u0000${e.slot ?? ''}`;
}

/**
 * The unified due queue. `limit` bounds the RESULT (the runner's deck), the
 * per-category fetches stay capped like their own sessions (50).
 */
export async function buildReviewAllQueue(learnerId: string, now: Date, limit = 50): Promise<ReviewAllQueueEntry[]> {
  const [kana, vocab, legacy] = await Promise.all([
    getKanaSrsStore()
      .listDueQueue(learnerId, now, 50)
      .catch(() => [] as KanaSrsQueueEntry[]),
    getVocabSrsStore()
      .listDueQueue(learnerId, now, 50)
      .catch(() => [] as VocabSrsQueueEntry[]),
    getFsrsReviewStore()
      .listDue(learnerId, now, 50)
      .catch(() => [] as Array<{ itemId: string; kind: string; wave: 1 | 2; dueAt: string }>),
  ]);

  const entries: ReviewAllQueueEntry[] = [];
  for (const e of kana) {
    entries.push({
      kind: 'kana',
      id: e.kanaId,
      slot: e.dimension,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      schedule: e.schedule,
    });
  }
  for (const e of vocab) {
    entries.push({
      kind: 'vocab',
      id: e.wordId,
      slot: e.facet,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      schedule: e.schedule,
    });
  }
  for (const e of legacy) {
    // slot carries the legacy row's kind (w/s/…) so the resolver can rebuild
    // the right card face — the ref stays persistable in the jsonb queue.
    entries.push({ kind: 'legacy', id: e.itemId, slot: e.kind, dueAt: e.dueAt, isFocus: false, state: 2 });
  }

  // dedupe (one slot never served twice) + REAL scheduler priority order
  const seen = new Set<string>();
  const unique = entries.filter((e) => (seen.has(refKey(e)) ? false : (seen.add(refKey(e)), true)));
  unique.sort((a, b) => {
    const pa = schedulerPriority({ key: refKey(a), dueAt: a.dueAt, isFocus: a.isFocus, state: a.state });
    const pb = schedulerPriority({ key: refKey(b), dueAt: b.dueAt, isFocus: b.isFocus, state: b.state });
    for (let i = 0; i < pa.length; i += 1) {
      if (pa[i] !== pb[i]) return pa[i]! - pb[i]!;
    }
    const ka = KIND_ORDER[a.kind] ?? 9;
    const kb = KIND_ORDER[b.kind] ?? 9;
    if (ka !== kb) return ka - kb;
    return refKey(a) < refKey(b) ? -1 : 1;
  });
  return unique.slice(0, Math.min(limit, 50));
}

export { refKey as reviewAllRefKey };
