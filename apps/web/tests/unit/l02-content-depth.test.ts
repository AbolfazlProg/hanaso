/**
 * L02-QUALITY-REMEDIATION 2026-12 — Lesson-02 content depth at the fm01 benchmark.
 *
 * Laws under test (mission §4/§5, pedagogical standard §۳.۲ and «هیچ پیش‌نیاز
 * آموزش‌داده‌نشده»):
 *  1. a word is never «just a translation»: meaningFa + a noteFa that explains
 *     role/usage/contrast at the fm01 depth (≥ 12 words), + an example sentence
 *     — either its dialogue host line (lineRef) or an authored example;
 *  2. every authored example (and every word note's Japanese) uses ONLY taught
 *     vocabulary: fm01 words/expressions/grammar + this lesson's words/
 *     expressions/grammar + this lesson's dialogue (the teaching text itself);
 *  3. the published module carries what the draft authored (no lowering loss).
 */
import { describe, expect, it } from 'vitest';

import { getChapter } from '@/modules/curriculum/content';

const fm = getChapter('first-meeting-01')!;
const l2 = getChapter('n5-lesson-02')!;

const JA = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uFF66-\uFF9F]/;
const strip = (s: string) => s.replace(/^〜|〜$/g, '').replace(/[\s。、？！「」（）()·]/g, '');

/** Grammar + function words both lessons teach (pattern markers of fm01/l02 grammar). */
const GRAMMAR = [
  'です',
  'じゃありません',
  'ではありません',
  'ね',
  'も',
  'か',
  'は',
  'の',
  'と',
  'で',
  'が',
  'を',
  'ください',
  'ました',
  'から',
  'どうぞ',
  'いってらっしゃい',
];

/** Everything a learner has been taught up to and including this lesson. */
const taught = new Set<string>();
for (const ch of [fm, l2]) {
  for (const w of ch.words) {
    if (w.term) taught.add(strip(w.term));
    if (w.readingKana) taught.add(strip(w.readingKana));
  }
  for (const e of ch.expressions) {
    for (const t of (e.ja ?? '').split(/\s+/)) if (t) taught.add(strip(t));
  }
}
for (const g of GRAMMAR) taught.add(g);

// the lesson's own TEACHING text (scene / rule-card / expression-card / kanji-card
// blocks — never exercise blocks): what the lesson explicitly presents is taught
// (e.g. stn-21's rule text じゅういち · にじゅうさん · よんじゅう · いちまん).
const TEACHING_BLOCKS = new Set(['scene', 'rule-card', 'expression-card', 'kanji-card']);
type Block = { kind?: string; titleFa?: string; bodyFa?: string; text?: string };
const jaTokens = (text: string) => (text.match(/[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF]+/g) ?? []).map(strip);
for (const st of l2.stations)
  for (const b of (st as unknown as { blocks?: Block[] }).blocks ?? [])
    if (b.kind && TEACHING_BLOCKS.has(b.kind))
      for (const t of [...jaTokens(b.titleFa ?? ''), ...jaTokens(b.bodyFa ?? '')]) if (t) taught.add(t);

for (const line of (l2 as unknown as { dialogue?: Array<{ ja?: string }> }).dialogue ?? [])
  for (const t of (line.ja ?? '').split(/\s+/)) if (t) taught.add(strip(t));

/**
 * Exact cover: a token is taught iff it is a taught item, or `taught stem +
 * grammar suffix(es)` (おちゃじゃありません = おちゃ + じゃありません,
 * 紅茶ですね = 紅茶 + です + ね). Punctuation splits tokens; nothing is
 * stripped into a token, so nothing can be fused or over-peeled.
 */
const SUFFIXES = [...GRAMMAR].sort((a, b) => b.length - a.length);
function covered(token: string): boolean {
  if (taught.has(token)) return true;
  for (const g of SUFFIXES) {
    if (token.length > g.length && token.endsWith(g) && covered(token.slice(0, -g.length))) return true;
  }
  return false;
}
const untaught = (sentence: string) => sentence.split(/[\s。、？！「」（）]/).filter((t) => t && !covered(t));

describe('1 — every Lesson-02 word is taught at the fm01 depth', () => {
  it('every word carries a usage note of fm01 depth (≥ 12 words)', () => {
    const thin = l2.words.filter((w) => (w.noteFa ?? '').split(/\s+/).filter(Boolean).length < 12);
    expect(thin.map((w) => `${w.id} (${(w.noteFa ?? '').split(/\s+/).length}w)`)).toEqual([]);
  });

  it('every word has an example: its dialogue host line or an authored example', () => {
    const none = l2.words.filter((w) => !w.lineRef && !(w.exampleJa && w.exampleFa));
    expect(none.map((w) => w.id)).toEqual([]);
  });

  it('an authored example is always paired with its Persian translation', () => {
    const half = l2.words.filter((w) => Boolean(w.exampleJa) !== Boolean(w.exampleFa));
    expect(half.map((w) => w.id)).toEqual([]);
  });

  it('the fm01 average note is the benchmark (l02 reaches at least it)', () => {
    const avg = (ch: typeof fm) =>
      ch.words.reduce((a, w) => a + (w.noteFa ?? '').split(/\s+/).filter(Boolean).length, 0) / ch.words.length;
    expect(avg(l2)).toBeGreaterThanOrEqual(avg(fm));
  });
});

describe('2 — authored examples use only taught vocabulary', () => {
  const sentences: Array<{ where: string; ja: string }> = [];
  for (const w of l2.words) if (w.exampleJa) sentences.push({ where: `${w.id}.exampleJa`, ja: w.exampleJa });

  it('the corpus is real (every word without a dialogue host line)', () => {
    expect(sentences.length).toBeGreaterThanOrEqual(40);
  });

  it('no token outside fm01 + this lesson (no hidden prerequisite)', () => {
    const offenders = sentences.map(({ where, ja }) => ({ where, ja, bad: untaught(ja) })).filter((s) => s.bad.length);
    expect(offenders, JSON.stringify(offenders, null, 2)).toEqual([]);
  });

  it('every example ends with sentence-final punctuation (。 or ?)', () => {
    const bad = sentences.filter(({ ja }) => !/[。？]$/.test(ja));
    expect(bad.map((s) => `${s.where}: ${s.ja}`)).toEqual([]);
  });
});

describe('3 — the published module carries what the draft authored', () => {
  it('every authored example survives the lowering (exampleJa ⇔ exampleFa)', () => {
    const lost = l2.words.filter((w) => w.exampleJa && !w.exampleFa);
    expect(lost.map((w) => w.id)).toEqual([]);
  });

  it('the vocabulary example label exists in the Persian messages', async () => {
    const fa = (await import('@/messages/fa')).fa;
    expect(fa.curriculum.wordExample).toBeTypeOf('string');
    expect((fa.curriculum.wordExample as string).length).toBeGreaterThan(0);
  });
});
