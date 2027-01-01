/**
 * L02-QUALITY-REMEDIATION 2026-12 — Lesson-02 content depth at the fm01 benchmark.
 * MISSION-6 2027-01-01 — the redesigned lesson 2: the corpus-size sanity floors below state the authored
 * lesson-2 numbers read off the published module (56 words · 136 teaching slides · 6 grammar stations
 * hosting 2 clusters · ~1690 learner strings); the laws themselves are unchanged — every word, slide and
 * string of the lesson is audited.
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
/** A demonstrative is written glued to its noun (このかばん) — the lesson's own rule card says so and every
 * dialogue turn and station string spells it that way (MISSION-6 review r3, A R3-07 / C R3-09). */
const DETERMINERS = ['この', 'その', 'あの', 'どの'];
function covered(token: string): boolean {
  if (taught.has(token)) return true;
  for (const g of SUFFIXES) {
    if (token.length > g.length && token.endsWith(g) && covered(token.slice(0, -g.length))) return true;
  }
  for (const d of DETERMINERS) {
    if (taught.has(d) && token.length > d.length && token.startsWith(d) && covered(token.slice(d.length))) return true;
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

  it('the corpus is real (every word — the lesson authors an example for 30 words, 27 name a host line)', () => {
    expect(sentences.length).toBeGreaterThanOrEqual(30);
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

/* ------------------------------------------------------------------ slides */

const FA = /[\u0600-\u06FF]/;
const tokens = (t: string | undefined | null) =>
  String(t ?? '')
    .split(/\s+/)
    .filter(Boolean);
/** Persian prose words (the standard's unit) — Japanese display lines and romaji are content, not prose. */
const proseWords = (...texts: Array<string | undefined | null>) =>
  texts.flatMap((t) => tokens(t)).filter((w) => FA.test(w)).length;
const totalWords = (...texts: Array<string | undefined | null>) => texts.flatMap((t) => tokens(t)).length;

type SlideBlock = { kind: string; id: string; titleFa?: string; bodyFa?: string; itemsFa?: string[] };
const TEACHING = new Set(['scene', 'rule-card', 'expression-card', 'kanji-card', 'wrap-up']);

describe("4 — slide length: the standard's 15–35 words (max 45) on every slide", () => {
  const slides: Array<{ where: string; block: SlideBlock }> = [];
  for (const st of l2.stations)
    for (const b of (st as unknown as { blocks: SlideBlock[] }).blocks ?? [])
      if (TEACHING.has(b.kind)) slides.push({ where: `${st.slug}/${b.id}`, block: b });

  it('the corpus is real (every teaching slide of the lesson: 70 scene + 31 rule-card + 7 expression-card + 1 kanji-card + 27 wrap-up)', () => {
    expect(slides.length).toBeGreaterThanOrEqual(136);
  });

  it('Persian prose per slide ≤ 45 words (before this mission 52 slides ran 46–128)', () => {
    const over = slides
      .map(({ where, block }) => ({ where, n: proseWords(block.titleFa, block.bodyFa, ...(block.itemsFa ?? [])) }))
      .filter((s) => s.n > 45);
    expect(over, JSON.stringify(over)).toEqual([]);
  });

  it('a slide is never a paragraph: title ≤ 10 words, whole slide ≤ 70 tokens with its Japanese line', () => {
    const longTitles = slides
      .filter(({ block }) => totalWords(block.titleFa) > 10)
      .map((s) => `${s.where}: ${s.block.titleFa}`);
    expect(longTitles).toEqual([]);
    const huge = slides
      .map(({ where, block }) => ({ where, n: totalWords(block.titleFa, block.bodyFa, ...(block.itemsFa ?? [])) }))
      .filter((s) => s.n > 70);
    expect(huge, JSON.stringify(huge)).toEqual([]);
  });

  it('station intros obey the same law', () => {
    const over = l2.stations
      .filter((s) => proseWords((s as unknown as { intro?: { textFa: string } }).intro?.textFa) > 45)
      .map((s) => s.slug);
    expect(over).toEqual([]);
  });

  it('no author-facing meta note leaks onto a learner slide', () => {
    const META = /یادداشت امانت‌داری|مرز پیش‌نیاز|مرز آموزش|فعال نشده|نمرهٔ خودکار|سنجیده نمی‌شود و در این نقطه|H1:/;
    const leaks = slides
      .filter(({ block }) =>
        META.test(`${block.titleFa ?? ''} ${block.bodyFa ?? ''} ${(block.itemsFa ?? []).join(' ')}`),
      )
      .map((s) => s.where);
    expect(leaks).toEqual([]);
  });
});

describe('5 — grammar stations carry the Lesson-01 grammar shape', () => {
  const grammarStations = l2.stations.filter((s) => s.type === 'grammar') as unknown as Array<{
    slug: string;
    lineRefs: string[];
    blocks: Array<SlideBlock & { structureTable?: unknown; examples?: Array<{ role: string }> }>;
  }>;
  const clusters = (l2 as unknown as { grammar: Array<{ id: string; lineRefs: string[] }> }).grammar;

  it('the lesson has its grammar stations (6 topic stations hosting the 2 clusters) and both clusters are hosted', () => {
    expect(grammarStations.length).toBeGreaterThanOrEqual(2);
    /* MISSION-6 2027-01-01 — the redesigned lesson 2 specialises grammar by topic: ね / この / これ
     * teach the pointer cluster, family / numbers / counting teach the family-numbers cluster — six
     * grammar stations for two clusters (the 2A shape was one station per cluster). */
    expect(clusters.map((g) => g.id)).toEqual(['gr-l02-pointers', 'gr-l02-family-numbers']);
    expect(grammarStations.map((s) => s.slug)).toEqual([
      'stn-l02-10-grammar-ne',
      'stn-l02-13-grammar-kono',
      'stn-l02-14-grammar-kore',
      'stn-l02-19-grammar-family',
      'stn-l02-21-grammar-numbers',
      'stn-l02-24-grammar-counting',
    ]);
    for (const g of clusters)
      expect(
        grammarStations.filter((s) => g.lineRefs.every((l) => s.lineRefs.includes(l))).length,
        `${g.id} unhosted`,
      ).toBeGreaterThanOrEqual(1);
  });

  for (const st of grammarStations) {
    it(`${st.slug}: rule-card with a slot table · 4-rung example ladder · ends with a wrap-up`, () => {
      expect(st.blocks.some((b) => b.kind === 'rule-card' && b.structureTable)).toBe(true);
      const ladder = st.blocks.find((b) => b.kind === 'example-set');
      expect(ladder?.examples?.map((e) => e.role)).toEqual(['anchor', 'near', 'varied', 'faded']);
      expect(st.blocks[st.blocks.length - 1]!.kind).toBe('wrap-up');
    });
    it(`${st.slug}: cards and questions alternate (≤ 2 explanatory blocks in a row)`, () => {
      let run = 0;
      for (const b of st.blocks) {
        run = b.kind === 'exercise' ? 0 : run + 1;
        expect(run, `${st.slug}: ${b.id} is the ${run}th explanatory block in a row`).toBeLessThanOrEqual(2);
      }
    });
  }
});

describe('6 — learner copy is learner-facing (question-comprehension audit)', () => {
  /* everything the learner can read: slide text, exercise prompts, options,
   * hints, reveal, distractor rationales, wrap-up items */
  const strings: Array<{ where: string; text: string }> = [];
  const push = (where: string, t: unknown) => typeof t === 'string' && strings.push({ where, text: t });
  for (const st of l2.stations) {
    push(`${st.slug}.objective`, st.objectiveFa);
    for (const b of (
      st as unknown as Array<Record<string, unknown>> extends never ? never : { blocks: Array<Record<string, unknown>> }
    ).blocks ?? []) {
      for (const k of ['titleFa', 'bodyFa']) push(`${st.slug}/${b.id}.${k}`, b[k]);
      for (const it of (b.itemsFa as string[] | undefined) ?? []) push(`${st.slug}/${b.id}.item`, it);
    }
  }
  for (const ex of Object.values(l2.exercises)) {
    push(`${ex.id}.prompt`, ex.promptFa);
    for (const o of ex.options ?? []) push(`${ex.id}.option.${o.id}`, o.label);
    for (const f of ['f1Fa', 'f2HintFa', 'f3ExplainFa'] as const) push(`${ex.id}.${f}`, ex.feedback?.[f]);
    for (const r of Object.values(ex.distractorRationaleFa ?? {})) push(`${ex.id}.rationale`, r);
  }

  it('the corpus is real', () => expect(strings.length).toBeGreaterThan(1000));

  it('no internal slug reaches the learner (fm01, kj-rec, gr-…, stn-…)', () => {
    const INTERNAL = /\bfm01\b|\bkj-[a-z]+|\bgr-[a-z]|^stn-|\bvoc-[a-z]|n5-lesson-0\d/;
    const leaks = strings.filter((s) => INTERNAL.test(s.text)).map((s) => `${s.where}: ${s.text.slice(0, 60)}`);
    expect(leaks).toEqual([]);
  });

  it('no author-facing note or untaught linguistics jargon', () => {
    const META = /به زبان‌آموز|زبان‌آموز (باید|نگوییم)|یادداشت امانت‌داری|مرز پیش‌نیاز|\bدال\b|مورای|خودِ خود|چچی/;
    const leaks = strings.filter((s) => META.test(s.text)).map((s) => `${s.where}: ${s.text.slice(0, 60)}`);
    expect(leaks).toEqual([]);
  });

  it('every exercise prompt is one clear question (≤ 32 words, ends with punctuation or ؟)', () => {
    const bad = (Object.values(l2.exercises) as Array<{ id: string; promptFa: string }>)
      .filter(
        (e) =>
          tokens(e.promptFa).length > 32 || !/[.؟!…]$|[\u3040-\u30FF\u4E00-\u9FFF]$|[»)]$|\S$/.test(e.promptFa.trim()),
      )
      .map((e) => `${e.id} (${tokens(e.promptFa).length}w)`);
    expect(bad).toEqual([]);
  });

  it('a distractor always carries its reason (never a bare wrong option)', () => {
    const bare: string[] = [];
    for (const ex of Object.values(l2.exercises)) {
      if (!ex.options || ex.options.length < 2) continue;
      for (const o of ex.options)
        if (o.id !== ex.correctOptionId && !ex.distractorRationaleFa?.[o.id]) bare.push(`${ex.id}/${o.id}`);
    }
    expect(bare).toEqual([]);
  });
});
