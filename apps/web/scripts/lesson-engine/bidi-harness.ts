/**
 * Bidi render harness — renders REAL chapter strings two ways (raw RTL vs the
 * shared engine) so the browser layout can be compared visually.
 * Run: npx tsx /tmp/bidi-harness.ts > /tmp/render/bidi.html
 */
import { writeFileSync } from 'node:fs';
import { segmentForDisplay } from '@/lib/bidi-runs';
import { getChapter } from '@/modules/curriculum/content';

const cases: Array<{ name: string; text: string }> = [
  { name: 'fa-before-ja', text: 'سپاس مؤدبانهٔ کامل (مؤدبانه‌تر از ありがとう)' },
  { name: 'ja-before-fa', text: 'ごめんください。 — پشت در و اعلام حضور' },
  {
    name: 'multi-ja-in-fa',
    text: 'پشت در: ごめんください。 هنگام ورود: おじゃまします。 پیش از خوردن: いただきます。',
  },
  { name: 'ja-in-parens', text: 'فصل ۰۳ — این کیست؟ اشاره‌ها، خانواده و شمارش (この人は誰ですか)' },
  { name: 'ja-sentence+fa', text: 'この ひと は わたし の はは です。 — این شخص، مادرِ من است.' },
  { name: 'arrow-between-ja', text: 'ごめんください。→ どうぞ はいってください。→ おじゃまします。' },
  { name: 'numbers', text: 'ぜんぶで 4 にん です。 — در مجموع ۴ نفر است.' },
  { name: 'fa-arrow-chain', text: 'この＋اسم = نزدیک گوینده · その＋اسم = نزدیک شنونده · あの＋اسم = دور از هر دو' },
  { name: 'quote-ja', text: '«かしこまりました» پاسخ رسمی میزبان است.' },
  { name: 'mixed-parens-ja', text: 'ذرهٔ ね (مثل ですね) در پایان جمله می‌آید.' },
  { name: 'latin-id', text: 'شناسهٔ ایستگاه stn-l02-02-visit-expr در فصل n5-lesson-02 است.' },
];

// real content samples from both chapters
const l02 = getChapter('n5-lesson-02')!;
const fm01 = getChapter('first-meeting-01')!;
const realSamples: Array<{ name: string; text: string }> = [];
for (const e of l02.expressions) {
  realSamples.push({ name: `l02-expr-fn-${e.id}`, text: e.functionFa });
  realSamples.push({ name: `l02-expr-reply-${e.id}`, text: e.replyFa });
}
for (const w of l02.words.slice(0, 12)) realSamples.push({ name: `l02-word-note-${w.id}`, text: w.noteFa ?? '' });
for (const e of fm01.expressions.slice(0, 4)) realSamples.push({ name: `fm01-expr-fn-${e.id}`, text: e.functionFa });
const ex = Object.values(l02.exercises).find((x) => (x.feedback?.f3ExplainFa ?? '').includes('ごめん'));
if (ex) realSamples.push({ name: 'l02-ex-f3', text: ex.feedback!.f3ExplainFa! });
const exAll = Object.values(l02.exercises)
  .filter((x) => /[\u3040-\u30ff]/.test(x.promptFa))
  .slice(0, 6)
  .map((x) => ({ name: `l02-prompt-${x.id}`, text: x.promptFa }));
realSamples.push(...exAll.filter((s) => s.text));

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const renderEngine = (text: string) =>
  segmentForDisplay(text)
    .map((p) =>
      p.dir === 'ltr'
        ? `<bdi dir="ltr"${p.lang === 'ja' ? ' lang="ja" class="ja"' : ''}>${esc(p.text)}</bdi>`
        : `<span>${esc(p.text)}</span>`,
    )
    .join('');

const rows = [...cases, ...realSamples]
  .map(
    (c) => `
  <div class="case">
    <div class="name">${esc(c.name)}</div>
    <div class="cell"><div class="lbl">RAW (current)</div><p dir="rtl" class="raw">${esc(c.text)}</p></div>
    <div class="cell"><div class="lbl">ENGINE (segmentForDisplay)</div><p dir="rtl" class="eng">${renderEngine(c.text)}</p></div>
    <div class="cell"><div class="lbl">LOGICAL</div><p dir="ltr" class="log">${esc(c.text)}</p></div>
  </div>`,
  )
  .join('');

writeFileSync(
  '/tmp/render/bidi.html',
  `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
body{font-family:Vazirmatn,'Noto Sans Arabic','Noto Sans JP',sans-serif;background:#f7f4ee;color:#1f2a44;margin:0;padding:16px}
.case{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;border-bottom:2px solid #ccc;padding:8px 0}
.name{grid-column:1/-1;font:600 12px monospace;color:#555;direction:ltr;text-align:left}
.cell{background:#fff;border:1px solid #ddd;border-radius:6px;padding:8px;min-width:0}
.lbl{font:600 10px monospace;color:#888;direction:ltr;text-align:left;margin-bottom:4px}
p{margin:0;font-size:17px;line-height:1.9;unicode-bidi:isolate}
.eng bdi[lang=ja]{font-family:'Noto Sans JP',sans-serif;background:#eef}
.log{direction:ltr;text-align:left;font-size:13px;color:#333}
@media (max-width:600px){.case{grid-template-columns:1fr}}
</style></head><body>
<h1 style="font-size:16px">Bidi harness — real chapter strings</h1>
${rows}
</body></html>`,
);
console.log('written /tmp/render/bidi.html — cases:', cases.length + realSamples.length);
