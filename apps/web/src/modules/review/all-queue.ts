/**
 * HANASO — REVIEW ALL QUEUE (owner mission §۶, 2026-12-08; ADAPTIVE
 * SCHEDULER, Issue #251 §۴ 2026-12-10): the mixed, scheduler-prioritized
 * queue across every ACTIVE review category.
 *
 * The hub's primary button runs ONE intelligent cycle over kana + vocab
 * (+ the retired legacy FSRS cards, which are a real live queue) — never a
 * naive concatenation. The build here:
 *  - pulls each category's REAL due queue from its store (the same entries
 *    the category session would serve — no separate truth);
 *  - tags every entry with its `kind` so the unified runner renders the
 *    right card and routes the grade to the right submit endpoint;
 *  - dedupes on the full ref key (kind + id + facet) — one slot is never
 *    served twice inside the same queue;
 *  - never invents cards: a category that is not yet live (kanji/grammar/
 *    expressions) contributes nothing, honestly.
 *
 * ADAPTIVE-SCHEDULER §۴ («هر دو مسیر از همین Scheduler استفاده کنند»):
 * the VOCAB entries arrive in the adaptive scheduler's own order (steps →
 * adaptive → coverage) and that order is NEVER inverted: kana/legacy entries
 * sort by the real time priority (due instant → focus → learning state),
 * and the vocab SEQUENCE is woven in by due-time anchors — a stable,
 * deterministic merge with no comparator cycles. For a vocab-only learner
 * the Review All queue is bit-identical to the dedicated /review/vocab
 * queue — one scheduler, one order, one experience.
 *
 * Category sessions stay INDEPENDENT: they read their own stores and their
 * own pinned sessions; Review All has its own pinned session table
 * (review_all_sessions, migration 0012). Grading a card through either path
 * hits the same store submit (idempotent on clientReviewId) — the FSRS
 * schedules are one truth, so neither session can corrupt the other.
 */
import { getFsrsReviewStore, getKanaSrsStore, getKanjiSrsStore, getVocabSrsStore } from '@/lib/poc/stores';
import type { KanaSrsQueueEntry } from '@/modules/kana-srs/scheduler';
import type { VocabSrsQueueEntry } from '@/modules/vocab-srs/scheduler';
import type { KanjiSrsQueueEntry } from '@/modules/kanji-srs/scheduler';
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

const KIND_ORDER: Record<string, number> = { kana: 0, vocab: 1, kanji: 2, legacy: 3 };

function refKey(e: ReviewAllQueueRef): string {
  return `${e.kind}\u0000${e.id}\u0000${e.slot ?? ''}`;
}

/** The non-vocab categories' comparator — the REAL time priority (due
 *  instant → focus → learning state), then kind, then the stable ref key. */
function nonVocabComparator(a: ReviewAllQueueEntry, b: ReviewAllQueueEntry): number {
  const pa = schedulerPriority({ key: refKey(a), dueAt: a.dueAt, isFocus: a.isFocus, state: a.state });
  const pb = schedulerPriority({ key: refKey(b), dueAt: b.dueAt, isFocus: b.isFocus, state: b.state });
  for (let i = 0; i < pa.length; i += 1) {
    if (pa[i] !== pb[i]) return pa[i]! - pb[i]!;
  }
  const ka = KIND_ORDER[a.kind] ?? 9;
  const kb = KIND_ORDER[b.kind] ?? 9;
  if (ka !== kb) return ka - kb;
  return refKey(a) < refKey(b) ? -1 : 1;
}

/** Weave the vocab SEQUENCE (already in the adaptive scheduler's order)
 * into the time-sorted non-vocab entries by due-time anchors — the vocab
 * order is never inverted, the non-vocab order is never inverted, and each
 * vocab card sits no later than the first non-vocab card that out-due's it.
 * Deterministic; no comparator cycles (it is a merge, not a sort). */
function weaveVocabSequence(nonVocab: ReviewAllQueueEntry[], vocab: ReviewAllQueueEntry[]): ReviewAllQueueEntry[] {
  const out: ReviewAllQueueEntry[] = [];
  let vi = 0;
  for (const nv of nonVocab) {
    const nvDue = Date.parse(nv.dueAt);
    while (vi < vocab.length && Date.parse(vocab[vi]!.dueAt) <= nvDue) {
      out.push(vocab[vi]!);
      vi += 1;
    }
    out.push(nv);
  }
  while (vi < vocab.length) {
    out.push(vocab[vi]!);
    vi += 1;
  }
  return out;
}

/**
 * The unified due queue. `limit` bounds the RESULT (the runner's deck), the
 * per-category fetches stay capped like their own sessions (50).
 */
export async function buildReviewAllQueue(learnerId: string, now: Date, limit = 200): Promise<ReviewAllQueueEntry[]> {
  const [kana, vocab, legacy, kanji] = await Promise.all([
    getKanaSrsStore()
      .listDueQueue(learnerId, now, 200)
      .catch(() => [] as KanaSrsQueueEntry[]),
    getVocabSrsStore()
      .listDueQueue(learnerId, now, 200)
      .catch(() => [] as VocabSrsQueueEntry[]),
    getFsrsReviewStore()
      .listDue(learnerId, now, 200)
      .catch(() => [] as Array<{ itemId: string; kind: string; wave: 1 | 2; dueAt: string }>),
    getKanjiSrsStore()
      .listDueQueue(learnerId, now, 200)
      .catch(() => [] as KanjiSrsQueueEntry[]),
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
  // the vocab slice arrives IN the adaptive scheduler's order — kept as its
  // own sequence (steps → adaptive → coverage, weakness-ordered, tier-major).
  const vocabEntries: ReviewAllQueueEntry[] = [];
  for (const e of vocab) {
    vocabEntries.push({
      kind: 'vocab',
      id: e.wordId,
      slot: e.facet,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      schedule: e.schedule,
    });
  }
  const nonVocab: ReviewAllQueueEntry[] = [];
  for (const e of legacy) {
    // slot carries the legacy row's kind (w/s/…) so the resolver can rebuild
    // the right card face — the ref stays persistable in the jsonb queue.
    nonVocab.push({ kind: 'legacy', id: e.itemId, slot: e.kind, dueAt: e.dueAt, isFocus: false, state: 2 });
  }
  /* KANJI-ADAPTIVE-SRS: the kanji slice — ONE due card per kanji, the facet
   * as its slot (the same entries /review/kanji serves; no separate truth). */
  for (const e of kanji) {
    nonVocab.push({
      kind: 'kanji',
      id: e.kanjiId,
      slot: e.facet,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      schedule: e.schedule,
    });
  }
  for (const e of entries) nonVocab.push(e);
  nonVocab.sort(nonVocabComparator);

  // dedupe (one slot never served twice) over the woven merge
  const woven = weaveVocabSequence(nonVocab, vocabEntries);
  const seen = new Set<string>();
  const unique = woven.filter((e) => (seen.has(refKey(e)) ? false : (seen.add(refKey(e)), true)));
  return unique.slice(0, Math.max(limit, 0));
}

export { refKey as reviewAllRefKey };
