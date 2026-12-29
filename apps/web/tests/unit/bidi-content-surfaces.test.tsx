/**
 * BIDI CONTENT SURFACES (L02-QUALITY-REMEDIATION 2026-12 — the mission's
 * mandatory mixed-direction tests).
 *
 * The product-wide law under test: every Persian content string that embeds
 * Japanese (or Latin/numbers) must render through the shared run engine
 * (`segmentForDisplay` → `MixedFaJaText` / `SmartMixedFaJaText`) so each LTR
 * run — INCLUDING its own trailing 。 and the brackets that enclose it — is
 * one isolated `<bdi dir="ltr">` island. A raw text node inside an RTL
 * container detaches the CJK punctuation (bidi class ON) from its sentence:
 * «はい。どなたですか。」 laid out as «。はい。どなたですか» (measured
 * geometrically on production before this fix).
 *
 * Three layers:
 *  1. the ENGINE over the mission's mixed-text cases + every Japanese-bearing
 *     string of BOTH published chapters (the real content corpus);
 *  2. the RENDERED components (the shared renderer + the review-card backs);
 *  3. a source-level guard: the content components may never regress to raw
 *     JSX children for the content fields this mission routed through the
 *     engine.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { segmentForDisplay } from '@/lib/bidi-runs';
import { MixedFaJaText } from '@/components/curriculum/mixed-fa-ja-text';
import { SmartMixedFaJaText } from '@/components/patterns/smart-ja-text';
import { getChapter } from '@/modules/curriculum/content';

const JA = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uFF66-\uFF9F]/;

/** Re-join the ltr segments of a segmentation (what the reader sees as islands). */
const ltrIslands = (text: string) =>
  segmentForDisplay(text)
    .filter((s) => s.dir === 'ltr')
    .map((s) => s.text);

describe("1 — the engine over the mission's mixed-text cases", () => {
  it('Persian before Japanese: the Japanese run (with its trailing 。) is ONE island', () => {
    const islands = ltrIslands('سپاس مؤدبانهٔ کامل — پاسخ میزبان: はい。どなたですか。');
    expect(islands).toEqual(['はい。どなたですか。']);
  });

  it('Japanese before Persian: the sentence keeps its period at its own end', () => {
    const segs = segmentForDisplay('ごめんください。 — پشت در و اعلام حضور');
    expect(segs[0]).toMatchObject({ dir: 'ltr', lang: 'ja', text: 'ごめんください。' });
    expect(segs[1]!.dir).toBe('rtl');
  });

  it('several Japanese phrases inside one Persian paragraph stay whole', () => {
    const islands = ltrIslands('پشت در: ごめんください。 هنگام ورود: おじゃまします。 پیش از خوردن: いただきます。');
    expect(islands).toEqual(['ごめんください。', 'おじゃまします。', 'いただきます。']);
  });

  it('Japanese inside parentheses: the bracket pair stays around its island, never mirrored away', () => {
    const segs = segmentForDisplay('فصل ۰۳ — این کیست؟ اشاره‌ها، خانواده و شمارش (この人は誰ですか)');
    const ja = segs.find((s) => s.dir === 'ltr')!;
    expect(ja.text).toBe('この人は誰ですか');
    // the logical neighbourhood is intact: «(» right before the island, «)» right after
    const joined = segs.map((s) => s.text).join('');
    expect(joined).toContain('(この人は誰ですか)');
  });

  it('a Japanese sentence with its Persian translation', () => {
    const segs = segmentForDisplay('この ひと は わたし の はは です。 — این شخص، مادرِ من است.');
    expect(segs[0]).toMatchObject({ dir: 'ltr', lang: 'ja', text: 'この ひと は わたし の はは です。' });
  });

  it('an arrow between two Japanese phrases: the notation chain stays one verbatim LTR island', () => {
    const islands = ltrIslands('ごめんください。→ どうぞ はいってください。→ おじゃまします。');
    expect(islands).toEqual(['ごめんください。→ どうぞ はいってください。→ おじゃまします。']);
  });

  it('an arrow chain that mixes Persian glosses flips its arrows but keeps each Japanese item whole', () => {
    const segs = segmentForDisplay('この＋اسم = نزدیک گوینده · その＋اسم = نزدیک شنونده');
    expect(segs.map((s) => s.text).join('')).toBe('この＋اسم = نزدیک گوینده · その＋اسم = نزدیک شنونده');
    expect(segs.find((s) => JA.test(s.text))!.dir).toBe('ltr');
  });

  it('numbers and punctuation: a Japanese sentence with a number stays one island', () => {
    expect(ltrIslands('ぜんぶで 4 にん です。 — در مجموع ۴ نفر است.')).toEqual(['ぜんぶで 4 にん です。']);
  });

  it('a Japanese phrase inside Persian guillemets', () => {
    const segs = segmentForDisplay('«かしこまりました» پاسخ رسمی میزبان است.');
    expect(segs.find((s) => JA.test(s.text))!.text).toBe('かしこまりました');
  });

  it('a Japanese term inside a Persian parenthetical that also holds Persian', () => {
    const segs = segmentForDisplay('ذرهٔ ね (مثل ですね) در پایان جمله می‌آید.');
    expect(segs.filter((s) => s.dir === 'ltr').map((s) => s.text)).toEqual(['ね', 'ですね']);
  });

  it('Latin identifiers inside Persian prose stay whole', () => {
    expect(ltrIslands('شناسهٔ ایستگاه stn-l02-02-visit-expr در فصل n5-lesson-02 است.')).toEqual([
      'stn-l02-02-visit-expr',
      'n5-lesson-02',
    ]);
  });

  it('a pure Japanese line is one verbatim island (no Persian, no arrows)', () => {
    expect(segmentForDisplay('いただきます。')).toEqual([{ text: 'いただきます。', dir: 'ltr', lang: 'ja' }]);
  });
});

describe('2 — the engine over EVERY Japanese-bearing string of both published chapters', () => {
  const chapters = ['first-meeting-01', 'n5-lesson-02'].map((s) => getChapter(s)!);
  const corpus: Array<{ where: string; text: string }> = [];
  for (const ch of chapters) {
    for (const w of ch.words)
      for (const k of ['meaningFa', 'noteFa'] as const)
        if (w[k] && JA.test(w[k])) corpus.push({ where: `${ch.slug}/${w.id}.${k}`, text: w[k]! });
    for (const e of ch.expressions)
      for (const k of ['functionFa', 'formalityFa', 'replyFa', 'taarofNoteFa'] as const)
        if (e[k] && JA.test(e[k])) corpus.push({ where: `${ch.slug}/${e.id}.${k}`, text: e[k]! });
    for (const ex of Object.values(ch.exercises)) {
      for (const k of ['promptFa', 'promptJa'] as const)
        if (ex[k] && JA.test(ex[k])) corpus.push({ where: `${ch.slug}/${ex.id}.${k}`, text: ex[k]! });
      for (const f of ['f1Fa', 'f2HintFa', 'f3ExplainFa'] as const)
        if (ex.feedback?.[f] && JA.test(ex.feedback[f]!))
          corpus.push({ where: `${ch.slug}/${ex.id}.${f}`, text: ex.feedback[f]! });
      for (const [id, r] of Object.entries(ex.distractorRationaleFa ?? {}))
        if (JA.test(r)) corpus.push({ where: `${ch.slug}/${ex.id}.rationale.${id}`, text: r });
      for (const o of ex.options ?? [])
        if (o.label && JA.test(o.label)) corpus.push({ where: `${ch.slug}/${ex.id}.option.${o.id}`, text: o.label });
    }
    for (const s of ch.stations) {
      if (s.titleFa && JA.test(s.titleFa)) corpus.push({ where: `${ch.slug}/${s.slug}.titleFa`, text: s.titleFa });
      if (s.objectiveFa && JA.test(s.objectiveFa))
        corpus.push({ where: `${ch.slug}/${s.slug}.objectiveFa`, text: s.objectiveFa });
    }
  }

  it('the corpus is real (hundreds of mixed strings from the shipped content)', () => {
    expect(corpus.length).toBeGreaterThan(300);
  });

  it('no Japanese character is ever emitted inside an RTL segment (every Japanese run is isolated)', () => {
    const offenders: string[] = [];
    for (const { where, text } of corpus) {
      for (const seg of segmentForDisplay(text)) {
        if (seg.dir === 'rtl' && JA.test(seg.text)) offenders.push(`${where}: «${seg.text}»`);
      }
    }
    expect(offenders, offenders.slice(0, 8).join('\n')).toEqual([]);
  });

  it('a Japanese sentence is never split into two islands by its own punctuation', () => {
    const offenders: string[] = [];
    for (const { where, text } of corpus) {
      const islands = ltrIslands(text);
      // two adjacent islands where the first ends without sentence-final punctuation and the
      // second begins with 。/、 — the classic raw-render detachment
      for (let i = 1; i < islands.length; i++) {
        if (/^[。、！」]/.test(islands[i]!) && /[^\s]$/u.test(islands[i - 1]!))
          offenders.push(`${where}: «${islands[i - 1]}» | «${islands[i]}»`);
      }
    }
    expect(offenders, offenders.slice(0, 8).join('\n')).toEqual([]);
  });
});

describe('3 — the rendered components isolate every Japanese run', () => {
  const cases = [
    '«خیلی متشکرم» — سپاس مؤدبانهٔ کامل (مؤدبانه‌تر از ありがとう)',
    'はい。どなたですか。',
    '（میزبان پذیرایی می‌کند: おちゃです。どうぞ。）',
    'پشت در: ごめんください。 هنگام ورود: おじゃまします。',
  ];
  for (const text of cases) {
    it(`MixedFaJaText wraps the Japanese of «${text.slice(0, 28)}…» in <bdi dir="ltr">`, () => {
      const html = renderToStaticMarkup(<MixedFaJaText text={text} />);
      const islands = segmentForDisplay(text).filter((s) => s.dir === 'ltr');
      expect(html.match(/<bdi dir="ltr"/g)?.length ?? 0).toBe(islands.length);
      for (const island of islands)
        expect(html).toContain(`>${island.text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</bdi>`);
    });
    it(`SmartMixedFaJaText keeps the same islands for «${text.slice(0, 28)}…»`, () => {
      const html = renderToStaticMarkup(<SmartMixedFaJaText text={text} inspect={false} />);
      expect(html.match(/<bdi dir="ltr"/g)?.length ?? 0).toBe(
        segmentForDisplay(text).filter((s) => s.dir === 'ltr').length,
      );
    });
  }

  it('a Japanese run carries lang="ja" + the ja-block font stack (WCAG 3.1.2 + the JP font)', () => {
    const html = renderToStaticMarkup(<MixedFaJaText text="پاسخ: はい。どなたですか。" />);
    expect(html).toMatch(/<bdi dir="ltr" lang="ja" class="ja-block">はい。どなたですか。<\/bdi>/);
  });
});

describe('4 — source guard: content surfaces never regress to raw text children', () => {
  /*
   * The fields this mission routed through the engine. A raw JSX child
   * `{x.field}` for any of them re-opens the production defect class — the
   * guard fails the build instead of the learner's page.
   */
  const guarded: Array<{ file: string; fields: string[] }> = [
    {
      file: 'src/components/curriculum/station-runner.tsx',
      fields: [
        'linkedLine.fa',
        'word.meaningFa',
        'word.noteFa',
        'word.exampleFa',
        'line.fa',
        'expr.functionFa',
        'expr.formalityFa',
        'expr.replyFa',
        'expr.taarofNoteFa',
        'example.reading',
        'example.fa',
        'item.readingFa',
        'opt.labelFa',
        'opt.bodyFa',
        'block.fsrsNoteFa',
        'lastWrongFa',
        'outcome.feedbackFa',
      ],
    },
    {
      file: 'src/components/review-card/vocab-back.tsx',
      fields: ['card.meaningFa', 'card.posFa', 'ex.fa', 'card.noteFa'],
    },
    { file: 'src/components/review-card/grammar-back.tsx', fields: ['p.marker', 'p.roleFa', 'ex.reading', 'ex.fa'] },
    { file: 'src/components/review-card/idiom-back.tsx', fields: ['card.meaningFa', 'card.registerFa'] },
    {
      file: 'src/components/review-card/kanji-back.tsx',
      fields: ['w.meaningFa', 'card.meaningFa', 'card.conceptFa', 'c.roleFa', 'card.mnemonicFa'],
    },
    { file: 'src/components/review-card/writing-stepper.tsx', fields: ['promptFa', 'feedbackFa'] },
    { file: 'src/components/curriculum/dialogue-focus-lines.tsx', fields: ['itemLabels?.[id] ?? id'] },
    { file: 'src/components/curriculum/mastery-gate.tsx', fields: ['opt.label'] },
  ];
  const root = process.cwd().endsWith('/apps/web') ? process.cwd() : join(process.cwd(), 'apps/web');
  for (const { file, fields } of guarded) {
    it(`${file} renders its content fields through the engine`, () => {
      const src = readFileSync(join(root, file), 'utf8');
      const lines = src.split('\n');
      const raw: string[] = [];
      lines.forEach((line, i) => {
        // JSX tags stripped: an ATTRIBUTE (key={p.marker}, text={x}) is never a text child
        line = line.replace(/<[^>]*>/g, '');
        if (/^\s*(\/\/|\/?\*)/.test(line)) return; // comments may quote the old shape
        for (const f of fields) {
          // a bare child `{field}` (optionally wrapped only by whitespace) — NOT `text={field}`
          if (
            new RegExp(`(?<!\\$)\\{\\s*${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\}`).test(line) &&
            !/text=\{/.test(line)
          )
            raw.push(`${i + 1}: ${line.trim()}`);
        }
      });
      expect(raw, raw.join('\n')).toEqual([]);
    });
  }
});
