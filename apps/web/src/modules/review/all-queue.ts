/**
 * HANASO — REVIEW ALL QUEUE (owner missions §۶ 2026-12-08; Issue #251 §۴
 * 2026-12-10; «اصلاح معماری اصلی Review» 2026-12-14).
 *
 * THE IDENTITY LAW (2026-12-14): a queue ref identifies the PRIMARY review
 * item — {kind, id}. The recall METHOD the occasion serves is NOT part of the
 * identity: the kana/vocab/kanji engines' entries carry `slot: null` plus
 * the transient `mode` (the Mode Selector's choice at build time — re-derived
 * at every page load, so a refresh or a re-serve after a skip lands on the
 * same deterministic method). Only the LEGACY refs keep a slot — it carries
 * the legacy row's content KIND (w/gr/chrk/s-line/…), which is part of that
 * item's identity, not a method.
 *
 * The build here:
 *  - pulls each engine's REAL due queue from its store (the same entries the
 *    category filter views serve — no separate truth); every engine now
 *    contributes ONE entry per primary item per due occasion;
 *  - tags every entry with its `kind` so the unified runner renders the
 *    right card and routes the grade to the right submit endpoint;
 *  - dedupes on the ref key — one primary item is never served twice inside
 *    the same queue;
 *  - never invents cards: a category with no live engine contributes only its
 *    honest legacy rows.
 *
 * ADAPTIVE-SCHEDULER §۴ («هر دو مسیر از همین Scheduler استفاده کنند»):
 * the VOCAB entries arrive in the adaptive scheduler's own order (steps →
 * coverage → adaptive) and that order is NEVER inverted: kana/kanji/legacy
 * entries sort by the real time priority (due instant → focus → learning
 * state), and the vocab SEQUENCE is woven in by due-time anchors — a stable,
 * deterministic merge with no comparator cycles. For a vocab-only learner
 * the Review All queue is bit-identical to the dedicated /review/vocab
 * queue — one scheduler, one order, one experience.
 *
 * ONE session: the pinned review session (review_all_sessions) owns every
 * surface's queue/pointer/reveal; no per-category session exists any more.
 */
import {
  getFsrsReviewStore,
  getGrammarSrsStore,
  getIdiomSrsStore,
  getKanaSrsStore,
  getKanjiSrsStore,
  getVocabSrsStore,
} from '@/lib/poc/stores';
import type { KanaSrsQueueEntry } from '@/modules/kana-srs/scheduler';
import type { KanjiSrsQueueEntry } from '@/modules/kanji-srs/scheduler';
import type { GrammarSrsQueueEntry } from '@/modules/grammar-srs/scheduler';
import type { IdiomSrsQueueEntry } from '@/modules/idiom-srs/scheduler';
import type { VocabSrsQueueEntry } from '@/modules/vocab-srs/scheduler';
import { schedulerPriority } from './session-reconcile';

/** The kind tags of the mixed queue. Future categories join as a new tag +
 *  a resolve branch — the architecture already carries them (mission §۶:
 *  «دسته‌های آینده از معماری حذف نشوند»). */
export type ReviewAllKind = 'kana' | 'vocab' | 'legacy' | 'kanji' | 'grammar' | 'idiom' | 'phrases';

/** A queue entry reference — persistable (review_all_sessions.queue jsonb).
 *  The identity is the PRIMARY ITEM: for the engines (kana/vocab/kanji) the
 *  slot is null — the served method is NOT identity; for a legacy row the
 *  slot carries the row's content kind (part of that item's identity). */
export interface ReviewAllQueueRef {
  kind: ReviewAllKind;
  /** kanaId (kana) / wordId (vocab) / kanjiId (kanji) / itemId (legacy). */
  id: string;
  /** null for the engines; the legacy row's content kind (w/gr/chrk/…) for
   *  legacy — never a method. */
  slot: string | null;
}

/** The resolved mixed entry the runner receives. `mode` is the Mode
 *  Selector's transient choice for this occasion (kana/vocab/kanji) — never
 *  part of the ref key. */
export interface ReviewAllQueueEntry extends ReviewAllQueueRef {
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** CP7: the learning-band entry entered through the learn-ahead window
   *  (served early when the runnable deck drains — Anki's law). */
  early?: boolean;
  /** The item's ONE underlying FSRS Card (per-button interval previews). */
  schedule?: unknown;
  /** The served method (kana dimension / vocab facet / kanji mode). */
  mode?: string;
}

const KIND_ORDER: Record<string, number> = { kana: 0, vocab: 1, kanji: 2, grammar: 3, idiom: 4, legacy: 5 };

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
 * per-category fetches stay capped like their own sessions (200).
 */
export async function buildReviewAllQueue(learnerId: string, now: Date, limit = 200): Promise<ReviewAllQueueEntry[]> {
  const [kana, vocab, kanji, grammar, idiom, legacy] = await Promise.all([
    getKanaSrsStore()
      .listDueQueue(learnerId, now, 200)
      .catch(() => [] as KanaSrsQueueEntry[]),
    getVocabSrsStore()
      .listDueQueue(learnerId, now, 200)
      .catch(() => [] as VocabSrsQueueEntry[]),
    getKanjiSrsStore()
      .listDueQueue(learnerId, now, 200)
      .catch(() => [] as KanjiSrsQueueEntry[]),
    getGrammarSrsStore()
      .listDueQueue(learnerId, now, 200)
      .catch(() => [] as GrammarSrsQueueEntry[]),
    getIdiomSrsStore()
      .listDueQueue(learnerId, now, 200)
      .catch(() => [] as IdiomSrsQueueEntry[]),
    getFsrsReviewStore()
      .listDue(learnerId, now, 200)
      .catch(() => [] as Array<{ itemId: string; kind: string; wave: 1 | 2; dueAt: string }>),
  ]);

  // the vocab slice arrives IN the adaptive scheduler's order — kept as its
  // own sequence (steps → coverage → adaptive, one entry per word).
  const vocabEntries: ReviewAllQueueEntry[] = [];
  for (const e of vocab) {
    vocabEntries.push({
      kind: 'vocab',
      id: e.wordId,
      slot: null, // the METHOD is not identity — `mode` is transient
      mode: e.facet,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      ...(e.early ? { early: true } : {}),
      schedule: e.schedule,
    });
  }
  const nonVocab: ReviewAllQueueEntry[] = [];
  for (const e of kana) {
    nonVocab.push({
      kind: 'kana',
      id: e.kanaId,
      slot: null,
      mode: e.dimension,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      ...(e.early ? { early: true } : {}),
      schedule: e.schedule,
    });
  }
  for (const e of kanji) {
    nonVocab.push({
      kind: 'kanji',
      id: e.kanjiId,
      slot: null,
      mode: e.mode,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      ...(e.early ? { early: true } : {}),
      schedule: e.schedule,
    });
  }
  /* GRAMMAR-SRS (2026-12-16): the grammar's ONE review item — the served
   * FACE (recall / translation / fill-blank) is the transient `mode`, never
   * part of the identity. ONE entry per grammar per due occasion. */
  for (const e of grammar) {
    nonVocab.push({
      kind: 'grammar',
      id: e.grammarId,
      slot: null,
      mode: e.mode,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      ...(e.early ? { early: true } : {}),
      schedule: e.schedule,
    });
  }
  /* IDIOM-SRS (2026-12-19): the idiom's ONE review item — the served FACE
   * (ja-meaning / meaning-ja) is the transient `mode`, never part of the
   * identity. ONE entry per idiom per due occasion. */
  for (const e of idiom) {
    nonVocab.push({
      kind: 'idiom',
      id: e.idiomId,
      slot: null,
      mode: e.mode,
      dueAt: e.dueAt,
      isFocus: e.isFocus,
      state: e.state,
      ...(e.early ? { early: true } : {}),
      schedule: e.schedule,
    });
  }
  for (const e of legacy) {
    // slot carries the legacy row's kind (w/s/…) so the resolver can rebuild
    // the right card face — the ref stays persistable in the jsonb queue.
    nonVocab.push({ kind: 'legacy', id: e.itemId, slot: e.kind, dueAt: e.dueAt, isFocus: false, state: 2 });
  }
  nonVocab.sort(nonVocabComparator);

  // dedupe (one primary item never served twice) over the woven merge
  const woven = weaveVocabSequence(nonVocab, vocabEntries);
  const seen = new Set<string>();
  const unique = woven.filter((e) => (seen.has(refKey(e)) ? false : (seen.add(refKey(e)), true)));
  return unique.slice(0, Math.max(limit, 0));
}

export { refKey as reviewAllRefKey };
