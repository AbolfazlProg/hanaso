/**
 * CONTENT-STUDIO S3 — generate the standard Markdown authoring pack for chapter
 * `first-meeting-01` from the extracted snapshot (the REAL content, zero guessing).
 * CH01PLUS PASS (2026-12-14): `--chapter kana-expansion-01` generates the same
 * pack for the kana-expansion chapter (studio dir `ch01plus`, snapshot from
 * extract-chapter.ts); the default remains the byte-stable ch02 pack.
 *
 * Output layout (ops/content-studio/ch02/pack/):
 *   README.md                        ← instructions for the external author model
 *   manifest.md                      ← station list, order, stable ids, source binding, hashes
 *   reference/vocabulary.md …        ← shared vocab/grammar/expressions/kanji/dialogue/audio/knowledge-map
 *   stations/stn-fm01-XX-*.md        ← one file per station (front matter + structured YAML blocks)
 *   HANASO-CHAPTER-02-CONTENT-PACK.md ← the ONE-file combined pack (split by markers)
 *   (payload copy: ops/content-studio/ch02/export/pack-payload.json)
 *
 * Run: cd apps/web && npx tsx scripts/content-studio/generate-pack.ts [--chapter kana-expansion-01]
 */
import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import { RENDERER_EXERCISE_TYPES, buildChapterPayload, exercisePayload, payloadDigest, toYaml, unitMapOf } from './lib';

const REPO_ROOT = path.resolve(process.cwd(), '..', '..');

/* -- the chapter selection: default = the original ch02 pipeline (byte-stable
 * output for first-meeting-01), `--chapter kana-expansion-01` = the CH01PLUS
 * studio dir. Only these two are wired; anything else fails loudly. */
const chapterArg =
  process.argv.find((a) => a.startsWith('--chapter='))?.slice('--chapter='.length) ??
  (process.argv.includes('--chapter') ? process.argv[process.argv.indexOf('--chapter') + 1] : undefined);
const STUDIO: string =
  chapterArg === 'kana-expansion-01' || chapterArg === 'kxp'
    ? 'ch01plus'
    : chapterArg === undefined || chapterArg === 'first-meeting-01'
      ? 'ch02'
      : (() => {
          throw new Error(`unknown --chapter '${chapterArg}' (supported: first-meeting-01, kana-expansion-01)`);
        })();

const SNAPSHOT = path.join(REPO_ROOT, 'ops', 'content-studio', STUDIO, 'export', 'chapter-snapshot.json');
const PACK_DIR = path.join(REPO_ROOT, 'ops', 'content-studio', STUDIO, 'pack');
const PAYLOAD_OUT = path.join(REPO_ROOT, 'ops', 'content-studio', STUDIO, 'export', 'pack-payload.json');

type Snapshot = typeof import('./extract-chapter.ts') extends never ? never : any;
const snap: Snapshot = JSON.parse(readFileSync(SNAPSHOT, 'utf8'));

const chapter = snap.chapter;

/* per-chapter authoring-pack profile — ch02 = the original fm01 pack (byte-identical
 * when run without args), ch01plus = the kana-expansion (kxp) pack. */
const PROFILE =
  STUDIO === 'ch01plus'
    ? {
        packTitle: 'HANASO — CHAPTER 01+ CONTENT PACK (single-file bundle)',
        combinedFile: 'HANASO-CHAPTER-01-PLUS-CONTENT-PACK.md',
        readmeTitle:
          '# دستورالعمل مدل نویسنده — فصل ۰۱+ «بسطِ نوشتار: داکوتن، هان‌داکوتن و یُوئون» (kana-expansion-01)',
        readmeIntro:
          'مأموریت تو **بازطراحی محتوای آموزشی** این فصل است: توضیحات فارسیِ قواعد داکوتن، هان‌داکوتن و یُوئون، متن کارت‌های صحنه و مثال‌ها، Hintها و بازخوردها — نه ویرایش ادبی سطحی.',
        protectedIds:
          '`stn-*`، `blk-*`، `ex-*`، `kn-*` (کانا)، `s-kana-expansion-01-l*`، شناسه‌های FSRS (`kn-rec-*` و مشابه) و شناسهٔ گزینه‌ها (`options[].id`).',
        stationFilesGlob: '`stations/stn-kxp-*.md`',
      }
    : {
        packTitle: 'HANASO — CHAPTER 02 CONTENT PACK (single-file bundle)',
        combinedFile: 'HANASO-CHAPTER-02-CONTENT-PACK.md',
        readmeTitle: '# دستورالعمل مدل نویسنده — فصل ۰۲ «اولین مکالمه» (first-meeting-01)',
        readmeIntro:
          'مأموریت تو **بازطراحی محتوای آموزشی** این فصل است: توضیحات فارسی، منطق سؤال‌ها، Hintها، بازخوردها، مثال‌ها و متن‌های آموزشی — نه ویرایش ادبی سطحی.',
        protectedIds:
          '`stn-*`، `blk-*`، `ex-*`، `voc-*`، `gr-*`، `chrk-*`، `kj-*`، `s-first-meeting-01-l*`، شناسه‌های FSRS (`w-*`، `s-*`، `gr-*`، `chrk-*`) و شناسهٔ گزینه‌ها (`options[].id`) و قطعه‌ها (`chunks[].id`).',
        stationFilesGlob: '`stations/stn-fm01-*.md`',
      };

const gitCommit = String(execSync('git rev-parse HEAD', { cwd: REPO_ROOT }))
  .toString()
  .trim();

/* ------------------------------------------------------------------ payload build (SHARED code path — lib.buildChapterPayload) */

const packPayload = buildChapterPayload(
  { ...chapter, stations: snap.stations, exercises: snap.exercises } as never,
  unitMapOf(chapter as never),
) as {
  contract: string;
  chapterSlug: string;
  stations: any[];
  exercises: Record<string, any>;
  masteryBank: { weights: any; weakPointMap: any; measureLabelsFa: any; exercises: any[] };
};
const stationPayloads = packPayload.stations;
const allExercises = packPayload.exercises;
const payloadHash = payloadDigest(packPayload);

/* ------------------------------------------------------------------ reference sections */

const faType: Record<string, string> = {
  'meaning-select': 'تشخیص معنی (متن → فارسی)',
  'audio-meaning': 'شنیدن → معنی',
  cloze: 'جای‌خالی الگو',
  'match-in-line': 'کدام واژه در این خط است',
  'word-order': 'چیدن قطعه‌ها به ترتیب',
  'speaker-identify': 'چه کسی گفت (صوت)',
  'response-select': 'پاسخ موقعیتی',
  'dialogue-order': 'ترتیب یک ردیف مکالمه',
  'listen-minimal-pair': 'جفت کمینهٔ شنیداری',
  'listen-who-asked': 'شنیداری خالص: چه/از چه کسی پرسید',
  'produce-template': 'تولید نیمه‌آزاد با قطعه‌ها',
  'open-production': 'تولید آزاد (متن باز)',
  'gist-select': 'جست مکالمه',
  'kana-recognition': 'تشخیص کانا (گلیف → صدا)',
  'kana-recall': 'بازیافت کانا (روماجی → گلیف)',
  'kana-decode': 'خوانش واژهٔ کانایی',
  'kana-listening': 'شنیدن صدا → انتخاب گلیف',
  'rule-listening': 'شنیدن واژه → انتخاب شکل نوشتاری',
};

function audioSummary(a: any): string {
  if (!a) return '—';
  if (a.unit === 'word') return `صوت مستقل واژه (${a.wordId})`;
  if (a.unit === 'word-form') return `صوت مستقل فرمِ ${a.text} (خانوادهٔ ${a.wordId})`;
  if (a.unit === 'sentence') return `صوت جمله: ${a.text}`;
  if (a.unit === 'line') return `صوت خط مکالمه (${a.lineRef})`;
  if (a.unit === 'context') return `صوت واژهٔ ${a.wordId} در بستر جمله`;
  return JSON.stringify(a);
}

/* ------------------------------------------------------------------ files */

rmSync(PACK_DIR, { recursive: true, force: true });
mkdirSync(path.join(PACK_DIR, 'stations'), { recursive: true });
mkdirSync(path.join(PACK_DIR, 'reference'), { recursive: true });

const SOURCE_BINDING = {
  gitCommit,
  sourceDigest: snap.meta.sourceDigest,
  registryDigest: snap.registry.digest,
  payloadDigest: payloadHash,
  exportedAt: snap.meta.exportedAt,
  contract: 'HANASO-CONTENT-PACK/1.0',
};

const faNum = (n: number | string): string => String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)] ?? d);

/* --------------------------------------------------------------- README.md */

const readme = `---
schemaVersion: 1
doc: README
pack: HANASO-CONTENT-PACK/1.0
chapter: ${chapter.slug}
audience: مدل نویسندهٔ خارجی (بازطراحی محتوای آموزشی فارسی و منطق سؤال‌ها)
---

${PROFILE.readmeTitle}

تو مدل نویسندهٔ فارسیِ متخصص آموزش ژاپنی هستی. ${PROFILE.readmeIntro} تو به کد، GitHub، دیتابیس یا Production دسترسی نداری؛ فقط همین بسته را می‌بینی و نسخهٔ بازنویسی‌شدهٔ همین بسته را تحویل می‌دهی.

## ۱) آنچه محافظت‌شده است — هرگز تغییر نده

- **شناسه‌های سیستمی**: ${PROFILE.protectedIds}
- **روابط Knowledge Registry و پیش‌نیازها**: \`targetConcept\`، \`assessesConcepts\`، \`lineRef\`، \`audio\`، \`wordId\`، \`expressionId\`، \`kanjiId\`، \`anchorWordIds\`، \`prerequisites\`، \`lineRefs\`، \`teaches\`.
- **ساختار آموزشی**: ترتیب ایستگاه‌ها (\`order\`)، ترتیب و نوع بلوک‌ها در هر ایستگاه، نوع ایستگاه، \`fsrsItems\`، بانک تسلط (\`mastery\`)، \`assessmentRole\`.
- اگر سؤال کاملاً تازه‌ای طراحی می‌کنی، آن را \`op: replace\` برای همان شناسه بگذار (محتوای همان جایگاه عوض می‌شود، شناسه و ارجاعات ثابت می‌ماند). سؤالِ اضافهٔ تازه با \`op: add\` و \`id: new-<نام-پیشنهادی>\` — شناسهٔ واقعی را سیستم در زمان اعمال می‌سازد. حذف فقط با \`op: delete\` و دلیل در \`deleteReasonFa\`.

## ۲) آنچه قابل بازطراحی است (فهرست مجاز)

- \`promptFa\` و \`promptJa\` / \`promptJaReading\` — متن سؤال (ژاپنیِ سؤال باید از دانش واقعاً آموزش‌دیده بیاید؛ اعتبارسنج خودکارِ بسته آن را بازبینی می‌کند).
- \`options[].label\` — گزینه‌ها (شناسه ثابت). گزینه‌های غلط باید منطقی و مرتبط باشند؛ \`distractorRationaleFa\` برای هر انحراف‌دهنده دلیل آموزشی بنویس.
- \`correctOptionId\`، \`correctOrder\`، \`acceptedChipOrder\`، \`clozeTokens\` — پاسخ درست و ساختار پاسخ.
- \`feedback.f1Fa / f2HintFa / f3ExplainFa\` — نردبان بازخورد (افزودهٔ خودکار / سرنخ / توضیح).
- \`difficulty\` (۱..۳) — فقط برای هم‌تراز کردن شیب دشواریِ خود ایستگاه.
- متن‌های فارسیِ بلوک‌های آموزشی: \`scene.bodyFa\`، \`rule-card.*Fa\`، \`example-set.examples[].{fa,whyFa,selfExplainFa,pronFa}\`، \`wrap-up.*Fa\`، \`character-scene.steps[].fa\`، \`word-wall\`، \`rule-prereq\`، \`listening-task\` و...
- سطح ژاپنیِ مثال‌ها (\`examples[].ja/reading\`، \`structureTable.rows\`، \`rule-contrast.a/b.ja\`) فقط با واژگان/گرامرِ در محدودهٔ فصل — اعتبارسنج پیش‌نیاز آن را می‌سنجد.
- \`op\` روی هر سؤال: \`keep | revise | replace | delete\`.

## ۳) استاندارد آموزشی (الزامی)

1. **مکالمه‌محوری** — فصل با مکالمهٔ طبیعی ژاپنی شروع می‌شود (ایستگاه لنگر). مواجههٔ اول «آموزش» نیست؛ هیچ سؤالی نباید قبل از تدریس واقعیِ آن مطلب، آن را پیش‌فرض بگیرد.
2. **آموزش مرحله‌ای** — هر ایستگاه یک هدف؛ قطعات کوچک؛ بلافاصله بعد از هر قطعه یک فعالیت آسانِ مرتبط؛ دشواری به‌تدریج بالا؛ مثال قبل از کاربرد مستقل؛ تمرین هدایت‌شده قبل از مستقل.
3. **بازطراحی سؤال ضعیف** — هدف سنجشِ هر سؤال را ارزیابی کن؛ اگر سؤال فقط «حفظ خلاصهٔ مکالمه» را می‌سنجد، بازطراحی‌اش کن تا «استفادهٔ واقعی از زبان» را بسنجد. از تکرار مکانیکی یک قالب بپرهیز. فقط انواع سؤالِ همین بسته (${faNum(RENDERER_EXERCISE_TYPES.length)} نوع Renderer) را به‌کار ببر — قابلیت اجرایی جدید اختراع نکن.
4. **فارسی طبیعی مبتدی‌پسند** — بدون ترجمهٔ تحت‌اللفظی و اصطلاح مصنوعی؛ اصطلاحات آموزشی یکدست؛ Romaji و تلفظ فارسی جایگزین آموزش خواندن ژاپنی نمی‌شوند.
5. **محدودهٔ واقعی فصل** — واژگان/گرامر/کانجی فقط با شناسه‌های واقعی Registry ارجاع شوند. \`A は B です\`، شکل منفی (\`では ありません\`)، \`も\` و \`〜から きました\` فقط در جایگاهی که بسته مشخص کرده می‌آیند. \`でした\` یا هر گرامر بیرون از محدوده ممنوع. هر مطلبِ نامطمئن فقط در \`proposed_new_content\` گزارش شود، نه در سؤال‌ها.
6. **صادق‌گویی صوت** — اگر صوت مستقل وجود ندارد، صادقانه گزارش کن؛ صدای جمله را جای صوت مستقل واژه نگذار.

## ۴) فرمت تحویل

- **بهترین حالت**: همان فایل‌های همین بسته را با همان نام‌ها برگردان (فقط محتوای قابل ویرایش تغییر کرده، \`op\`ها صریح).
- **یا**: فایل تجمیعی \`${PROFILE.combinedFile}\` را با همان نشانه‌های تقسیم (\`<!-- ==== SECTION: <path> ==== -->\`) برگردان — سیستم آن را به فایل‌ها می‌شکافد.
- YAMLها باید معتبر بمانند؛ بلوک‌های \`yaml ex:...\` را حذف یا ادغام نکن.
- در انتهای فایل تجمیعیِ برگشتی، یک بخش \`proposed_new_content\` اضافه کن و هر مطلبِ نو (واژه/گرامر/کانجی/مثال خارج از محدوده) را فقط همان‌جا بنویس.
- هیچ درصد، امتیاز یا رتبه‌بندی ساختگی اضافه نکن؛ ناوبری و رفتار درس را تغییر نده.

## ۵) اتصال منبع (Source Binding)

این بسته به نسخهٔ مشخصی از محتوای مخزن گره خورده است:

\`\`\`yaml
${toYaml(SOURCE_BINDING).trim()}
\`\`\`

اگر \`sourceDigest\` هنگام Import با مخزن ناسازگار بود، اعمال تغییرات متوقف می‌شود (تشخیص نسخهٔ قدیمی منبع). \`payloadDigest\` درستیِ حمل بسته را تثبیت می‌کند.

## ۶) مرجع‌های مشترک

- واژگان: \`reference/vocabulary.md\` · گرامر: \`reference/grammar.md\` · عبارت‌ها: \`reference/expressions.md\`
- کانجی: \`reference/kanji.md\` · مکالمهٔ لنگر: \`reference/dialogue.md\` · صوت: \`reference/audio.md\`
- نقشهٔ دانش هر ایستگاه (قبل/خود ایستگاه): \`reference/knowledge-map.md\` · بانک دروازهٔ فصل: \`reference/mastery-bank.md\`
`;
writeFileSync(path.join(PACK_DIR, 'README.md'), readme, 'utf8');

/* --------------------------------------------------------------- manifest.md */

const stationRows = snap.stations.map((st: any) => {
  const exIds = st.blocks.filter((b: any) => b.kind === 'exercise').flatMap((b: any) => b.exerciseIds);
  return `| ${st.order} | \`${st.slug}\` | ${st.type} | ${st.core ? 'هسته' : 'اختیاری'} | ${st.titleFa} | ${st.prerequisites.map((p: string) => `\`${p}\``).join(' ') || '—'} | ${exIds.length} | [\`stations/${st.slug}.md\`](stations/${st.slug}.md) |`;
});

const manifest = `---
schemaVersion: 1
doc: manifest
${toYaml(SOURCE_BINDING).trim()}
chapterTitleFa: ${JSON.stringify(chapter.titleFa)}
canDoFa: ${JSON.stringify(chapter.canDoFa)}
level: ${chapter.levelCode}
prerequisiteChapter: ${chapter.prerequisiteChapterSlug}
dialogueSlug: ${chapter.dialogueSlug}
estMinutes: ${chapter.estMinutes}
counts: {stations: ${snap.stations.length}, exercises: ${Object.keys(allExercises).length}, words: ${snap.words.length}, grammar: ${snap.grammar.length}, expressions: ${snap.expressions.length}, idioms: ${(snap.idioms ?? []).length}, kanji: ${snap.kanji.length}, dialogueLines: ${snap.dialogue.lines.length}}
protected: [شناسه‌های سیستمی, روابط Knowledge Registry, پیش‌نیازها, ترتیب ایستگاه‌ها, ترتیب/نوع بلوک‌ها, بانک تسلط, fsrsItems]
editable: [متن‌های فارسی آموزش, متن سؤال, گزینه‌ها(برچسب), پاسخ درست, Hint, بازخورد, مثال‌ها(در محدودهٔ دانش), difficulty, op]
---

# Manifest — فهرست ایستگاه‌ها و شناسه‌های پایدار

## ایستگاه‌ها (به ترتیب گام — ترتیب و پیش‌نیازها محافظت‌شده)

| # | شناسه | نوع | هسته؟ | عنوان | پیش‌نیازها | سؤال‌ها | فایل |
| - | ----- | --- | ----- | ----- | ---------- | ------- | ---- |
${stationRows.join('\n')}

## واحدهای داستانی

${(chapter.units ?? [])
  .map(
    (u: any) => `### \`${u.slug}\` — ${u.titleFa}
${u.summaryFa}
ایستگاه‌ها: ${u.stationSlugs.map((s: string) => `\`${s}\``).join(' · ')}`,
  )
  .join('\n\n')}

## بانک تسلط فصل (محافظت‌شده)

- وزن‌ها: ${JSON.stringify(chapter.mastery.weights)}
- نقشهٔ ضعف: ${JSON.stringify(chapter.mastery.weakPointMap)}

## مکالمهٔ لنگر — ${faNum(snap.dialogue.lines.length)} خط (متن کامل در \`reference/dialogue.md\`)

خطوط: ${snap.dialogue.lines.map((l: any) => `\`${l.id}\``).join(' · ')}

## نگاشت انواع سؤال به Renderer (${faNum(RENDERER_EXERCISE_TYPES.length)} نوع پشتیبانی‌شده)

${RENDERER_EXERCISE_TYPES.map((t) => `- \`${t}\` — ${faType[t] ?? ''}`).join('\n')}

## فایل‌های بسته

- \`README.md\` — دستورالعمل مدل نویسنده
- \`manifest.md\` — همین فایل
- ${PROFILE.stationFilesGlob} — ${snap.stations.length} فایل ایستگاه
- \`reference/{vocabulary,grammar,expressions,kanji,dialogue,audio,knowledge-map,mastery-bank}.md\`
- \`${PROFILE.combinedFile}\` — فایل تجمیعی (همین بسته در یک فایل)
`;
writeFileSync(path.join(PACK_DIR, 'manifest.md'), manifest, 'utf8');

/* --------------------------------------------------------------- reference files */

const vocabTable = snap.words
  .map(
    (w: any) => `### \`${w.id}\` — ${w.term}［${w.readingKana}］ · ${w.romaji}
- معنی: ${w.meaningFa}
- نکتهٔ کارت: ${w.noteFa ?? '—'}
- خط منبع: \`${w.lineRef}\` · صوت مستقل: \`${w.wordAudio ?? 'ندارد — صادقانه گزارش شود'}\`
- کارت‌های FSRS: \`${w.fsrs.w}\` (متن) · \`${w.fsrs.s}\` (صوتی)
- Furigana: ${w.termFurigana}`,
  )
  .join('\n\n');

writeFileSync(
  path.join(PACK_DIR, 'reference', 'vocabulary.md'),
  `---
schemaVersion: 1
doc: reference-vocabulary
chapter: ${chapter.slug}
---

# مرجع واژگان فصل (${faNum(snap.words.length)} واژه — شناسه‌ها محافظت‌شده)

${vocabTable}
`,
  'utf8',
);

writeFileSync(
  path.join(PACK_DIR, 'reference', 'grammar.md'),
  `---
schemaVersion: 1
doc: reference-grammar
chapter: ${chapter.slug}
---

# مرجع گرامر فصل (${faNum(snap.grammar.length)} خوشه — محدودهٔ واقعی فصل)

${snap.grammar
  .map(
    (g: any) => `### \`${g.id}\` — ${g.pattern}
- ${g.titleFa}
- خطوط منبع: ${g.lineRefs.map((l: string) => `\`${l}\``).join(' · ')}
- کارت FSRS: \`${g.fsrs.gr}\`
${g.conceptFa ? `- مفهوم: ${g.conceptFa}` : ''}
${g.usageFa ? `- کاربرد: ${g.usageFa}` : ''}
${
  g.structureParts && g.structureParts.length > 0
    ? `- ساختار: ${g.structureParts.map((p: any) => `\`${p.marker}\` = ${p.roleFa}`).join('؛ ')}`
    : ''
}
${g.keyElements && g.keyElements.length > 0 ? `- عناصر کلیدی: ${g.keyElements.map((k: string) => `\`${k}\``).join(' · ')}` : ''}
${
  g.examples && g.examples.length > 0
    ? `- مثال‌ها:\n${g.examples.map((ex: any) => `  - ${ex.ja}${ex.reading ? `［${ex.reading}］` : ''} — ${ex.fa}`).join('\n')}`
    : ''
}
${g.recall ? `- وجه یادآوری (A) — نشانه: ${g.recall.promptFa}` : ''}
${
  g.translation && g.translation.length > 0
    ? `- وجه ترجمه (B):\n${g.translation
        .map(
          (t: any) =>
            `  - ${t.fa} → \`${t.ja}\`${t.altJa && t.altJa.length > 0 ? ` (پاسخ‌های معتبر دیگر: ${t.altJa.map((a: string) => `\`${a}\``).join(' · ')})` : ''}`,
        )
        .join('\n')}`
    : ''
}
${
  g.fillBlank && g.fillBlank.length > 0
    ? `- وجه جای خالی (C):\n${g.fillBlank.map((f: any) => `  - \`${f.template}\` → پاسخ: \`${f.answer}\`${f.noteFa ? ` — ${f.noteFa}` : ''}`).join('\n')}`
    : ''
}`,
  )
  .join('\n\n')}

> محدوده: فقط همین ${faNum(snap.grammar.length)} الگو در این فصل تدریس می‌شوند. \`でした\` و هر الگوی دیگر ممنوع است مگر در \`proposed_new_content\`.
`,
  'utf8',
);

writeFileSync(
  path.join(PACK_DIR, 'reference', 'expressions.md'),
  `---
schemaVersion: 1
doc: reference-expressions
chapter: ${chapter.slug}
---

# مرجع عبارت‌های کاربردی (${faNum(snap.expressions.length)} عبارت)

${snap.expressions
  .map(
    (e: any) => `### \`${e.id}\` — ${e.ja}［${e.reading}］
- کارکرد: ${e.functionFa}
- رسمیت: ${e.formalityFa} · پاسخ متقابل: ${e.replyFa}
${e.taarofNoteFa ? `- نکتهٔ تعارف: ${e.taarofNoteFa}` : ''}
- خط منبع: \`${e.lineRef}\` · کارت FSRS: \`${e.fsrs.chrk}\``,
  )
  .join('\n\n')}
`,
  'utf8',
);

writeFileSync(
  path.join(PACK_DIR, 'reference', 'idioms.md'),
  `---
schemaVersion: 1
doc: reference-idioms
chapter: ${chapter.slug}
---

# مرجع اصطلاحات فصل (${faNum((snap.idioms ?? []).length)} اصطلاح — شناسه‌ها محافظت‌شده)

${(snap.idioms ?? [])
  .map(
    (i: any) => `### \`${i.id}\` — ${i.expressionJa}
- دسته: ${i.category}
- خوانش: ${i.readingKana}
- معنی اصطلاحی: ${i.meaningFa}
- توضیح: ${i.explanationFa}
- سرنخ وجه Meaning → Japanese: ${i.review?.meaningToJa?.promptFa ?? '—'}
- مثال‌ها: ${(i.examples ?? []).length}`,
  )
  .join('\n\n')}

> هر اصطلاح یک Review Item با دقیقاً دو وجه دارد: Japanese → Meaning و Meaning → Japanese.
`,
  'utf8',
);

const kanjiTable = snap.kanji
  .map(
    (k: any) => `### \`${k.kanjiId}\` — ${k.reference.character}
- معنی: ${k.reference.meaningFa ?? JSON.stringify(k.reference.meaningsFa ?? k.reference.meaning)}
- خوانش‌ها: ${JSON.stringify(k.reference.readings ?? k.reference)}
- ضربه‌ها: ${k.reference.strokes}
- واژه‌های لنگر: ${k.anchorWordIds.map((w: string) => `\`${w}\``).join(' · ')}
- ایستگاه تدریس: \`stn-fm01-23-kanji\`
- یادداشت کارت: ${k.reference.noteFa ?? k.noteFa ?? '—'}
- **پروندهٔ سه‌وجه (KANJI-REVIEW §۷ — محتوای محافظت‌شده، فقط از مرجع زنده تولید می‌شود):**
  - مفهوم و کاربرد: ${k.conceptFa ?? '—'}
  - اجزای شکل: ${(k.components ?? []).map((c: any) => `${c.part} = ${c.roleFa}`).join(' · ') || '—'}
  - شیوهٔ به‌خاطر‌سپردن: ${k.mnemonicFa ?? '—'}
  - واژه‌های وجه خواندن: ${(k.readingWordIds ?? k.anchorWordIds).map((w: string) => `\`${w}\``).join(' · ')}
  - سرنخ‌های وجه نوشتن: ${(k.writingWordIds ?? k.anchorWordIds).map((w: string) => `\`${w}\``).join(' · ')}
  - سرنخ معنایی نوشتن: ${k.writingHintFa ?? '—'}`,
  )
  .join('\n\n');
const kanjiScopeNote =
  '> بقیهٔ کانجی‌های واژه‌های این فصل (日/本/中/大/学/先/生/来) فقط ۱ واژهٔ لنگر دارند → طبق قاعدهٔ ≥۲ لنگر، تدریس اختصاصی ندارند و کانجیِ آن‌ها فقط با Furigana روی کارت واژه دیده می‌شود.';
const kanjiBody = snap.kanji.length === 0 ? 'این فصل کانجی اختصاصی ندارد.' : `${kanjiTable}\n\n${kanjiScopeNote}`;

writeFileSync(
  path.join(PACK_DIR, 'reference', 'kanji.md'),
  `---
schemaVersion: 1
doc: reference-kanji
chapter: ${chapter.slug}
---

# مرجع کانجی فصل (${faNum(snap.kanji.length)} کانجی اختصاصی — از مرجع N5)

${kanjiBody}
`,
  'utf8',
);

const dlgLines = snap.dialogue.lines
  .map((l: any) => {
    const sp = snap.characters[l.speaker]?.nameFa ?? l.speaker;
    const co = l.coSpeaker ? ` + ${snap.characters[l.coSpeaker]?.nameFa ?? l.coSpeaker}` : '';
    const audio = snap.audio.dialogueLines[l.id] ? '🎧' : '🎧 ندارند — placeholder صادقانه';
    return `### ${l.id} — ${sp}${co}${l.emotion ? ` (${l.emotion})` : ''}
- **ژاپنی:** ${l.text}
- **تایپ‌ها:** ${l.tokens.map((t: any) => `${t.surface}[${t.reading}]`).join(' ')}
- **فارسی:** ${l.fa}
- تدریس: ${l.teaches.map((t: string) => `\`${t}\``).join(' · ') || '—'}
- صوت: ${audio}`;
  })
  .join('\n\n');

writeFileSync(
  path.join(PACK_DIR, 'reference', 'dialogue.md'),
  `---
schemaVersion: 1
doc: reference-dialogue
chapter: ${chapter.slug}
scene: ${JSON.stringify(snap.dialogue.scene)}
---

# مکالمهٔ لنگر — ${snap.dialogue.lines.length} خط (${chapter.dialogueSlug})

> مواجههٔ اول «تدریس» نیست؛ هر مطلب فقط در ایستگاه آموزشی خودش تدریس می‌شود (\`teaches\` هر خط در \`knowledge-map.md\` ثبت شده).

${dlgLines}
`,
  'utf8',
);

/* chapter-driven word audio: keep only entries whose id is the independent audio of one
 * of THIS chapter's words (snap.words[].wordAudio) — the identical list to the old
 * wa-fm01 prefix filter for ch02; empty for chapters without words (kxp). */
const chapterWordAudioIds = new Set(snap.words.map((w: any) => w.wordAudio).filter(Boolean));
const wordAudioRowList = Object.entries(snap.audio.words as Record<string, any>)
  .filter(([k]) => chapterWordAudioIds.has(k))
  .map(
    ([k, v]) =>
      `| \`${k}\` | ${v.text} | \`${v.targetId}\` | ${v.audioType} | ${v.voice.name} | ${v.validation?.status ?? '?'} | \`${v.path.opus}\` |`,
  );
const wordAudioRows = wordAudioRowList.join('\n');
const hostAudioIds = Object.keys(snap.audio.hostwords as Record<string, unknown>);
const dlgAudioRows = Object.entries(snap.audio.dialogueLines as Record<string, any>)
  .map(([k, v]) => `| \`${k}\` | ${v.text ?? ''} | ${v.voice?.name ?? ''} | ${v.validation?.status ?? '?'} |`)
  .join('\n');

writeFileSync(
  path.join(PACK_DIR, 'reference', 'audio.md'),
  `---
schemaVersion: 1
doc: reference-audio
chapter: ${chapter.slug}
---

# مرجع صوت (صادقانه — صوت واقعیِ commit‌شده فقط این‌هاست)

## صوت مستقل واژه‌ها (${wordAudioRowList.length} از ${faNum(snap.words.length)} واژه)

| شناسه | متن spoken | واژه | واحد | صدا | اعتبارسنجی | مسیر |
| ----- | ---------- | ---- | ---- | --- | ---------- | ---- |
${wordAudioRows}

## صوت خطوط مکالمه

| خط | متن | صدا | اعتبارسنجی |
| -- | --- | --- | ---------- |
${dlgAudioRows}

## قواعد صدا برای مدل نویسنده

- صدای جمله یا خط مکالمه هرگز جای صوت مستقل واژه استفاده نمی‌شود (واحد صوت باید با واحد آموزش برابر باشد).
- \`${hostAudioIds.length}\` صوت hostword (جفت‌های کمینهٔ کانا) موجود است — شناسه‌ها: ${hostAudioIds.slice(0, 8).join(', ')}…
- خطوط بدون صوتِ واقعی: فقط با Placeholder صادقانه گزارش شوند. تولید صوت روی VPS/Production ممنوع؛ فایل نهایی فقط از Runner خارجی و وارد مخزن.
`,
  'utf8',
);

/* knowledge map — per-station cumulative taught sets */
const kmRows = snap.stations.map((st: any) => {
  const km = snap.registry.perStationKnowledge[st.slug];
  return `### ${st.order}. \`${st.slug}\` (${st.type})
- تا قبل این ایستگاه: ${km.cumulativeBefore.length} مدخل دانش
- در این ایستگاه تدریس می‌شود: ${km.taughtHere.length ? km.taughtHere.map((t: string) => `\`${t}\``).join(' · ') : '—'}
- مجموع تا پایان ایستگاه: ${km.cumulative.length} مدخل`;
});

writeFileSync(
  path.join(PACK_DIR, 'reference', 'knowledge-map.md'),
  `---
schemaVersion: 1
doc: reference-knowledge-map
chapter: ${chapter.slug}
registryDigest: ${snap.registry.digest}
---

# نقشهٔ دانش هر ایستگاه — «چه چیزی در کجا تدریس می‌شود»

> قاعدهٔ طلایی: هیچ سؤال/گزینه/Hint/Feedback/توضیحی نباید دانشی را پیش‌فرض بگیرد که تا آن نقطه تدریس نشده. مدخل‌ها شامل زنجیرهٔ پیش‌نیاز فصل (\`kana-foundation-01\`) هم می‌شوند.

${kmRows.join('\n\n')}

> فهرست کامل شناسه‌های دانشِ هر ایستگاه (ماشین‌خوان) در \`ops/content-studio/${STUDIO}/export/chapter-snapshot.json\` → \`registry.perStationKnowledge\`.
`,
  'utf8',
);

/* mastery bank — the 12 gate exercises (assessment page, not a walk station) */
const masteryExercises = Object.values(snap.exercises as Record<string, any>).filter(
  (e) => e.assessmentRole !== 'practice',
);
const masteryByMeasure: Record<string, any[]> = {};
for (const e of masteryExercises) {
  const m = e.assessmentRole.replace('mastery_', '');
  (masteryByMeasure[m] ??= []).push(e);
}
writeFileSync(
  path.join(PACK_DIR, 'reference', 'mastery-bank.md'),
  `---
schemaVersion: 1
doc: reference-mastery-bank
chapter: ${chapter.slug}
---

# بانک تسلط فصل — دروازهٔ فهم (M1..M5) — محافظت‌شده در ساختار، بازنویسی‌پذیر در محتوا

> این ${faNum(masteryExercises.length)} سؤال بانک دروازهٔ فصل‌اند (صفحهٔ سنجش پایانی — هرگز ایستگاه گام نیستند، DD-048). وزن‌ها و نقشهٔ ضعف محافظت‌شده‌اند؛ متن/گزینه/بازخورد قابل بازطراحی با همان قواعد بسته.

- وزن سنجه‌ها: ${JSON.stringify(chapter.mastery.weights)}
- نقشهٔ بازگشت ضعف: ${JSON.stringify(chapter.mastery.weakPointMap)}

${Object.entries(masteryByMeasure)
  .map(
    ([m, exs]) => `## سنجهٔ ${m} — ${exs.length} سؤال

${exs
  .map(
    (ex) => `### سؤال \`${ex.id}\` — ${ex.type} (${faType[ex.type] ?? ''}) · d${faNum(ex.difficulty)}
\`\`\`yaml ex:${ex.id}
${toYaml(exercisePayload(ex, 'keep')).trim()}
\`\`\``,
  )
  .join('\n\n')}`,
  )
  .join('\n\n')}
`,
  'utf8',
);

/* --------------------------------------------------------------- station files */

function blockHeading(i: number, b: any): string {
  const label: Record<string, string> = {
    scene: 'کارت صحنه',
    'dialogue-player': 'پخش مکالمه',
    'vocab-card': 'واژه‌کارت',
    'expression-card': 'کارت عبارت',
    'kanji-card': 'کارت کانجی',
    'idiom-card': 'کارت اصطلاح',
    'rule-card': 'کارت قاعده',
    'example-set': 'مجموعهٔ مثال (پلکان fading)',
    'structured-input': 'ورودی ساختاریافته',
    'guided-discovery': 'کشف هدایت‌شده',
    'rule-prereq': 'اسلاید پیش‌نیاز',
    'rule-contrast': 'اسلاید تقابل',
    'rule-step': 'اسلاید تک‌مفهوم',
    'writing-practice': 'تمرین نوشتن',
    'character-scene': 'صحنهٔ ارتباطی',
    'listening-task': 'تکلیف شنیداری',
    'realworld-board': 'تابلوی دنیای واقعی',
    'word-wall': 'دیوار واژه‌ها',
    'drill-menu': 'منوی دریل',
    'name-katakana': 'نام کاتاکانایی',
    exercise: 'تمرین',
    'wrap-up': 'جمع‌بندی',
  };
  return `## بلوک ${i + 1} · \`${b.id}\` — ${b.kind}${label[b.kind] ? ` (${label[b.kind]})` : ''}`;
}

for (const sp of stationPayloads) {
  const st = sp.station as Record<string, any>;
  const km = snap.registry.perStationKnowledge[st.slug as string];
  const fm = {
    schemaVersion: 1,
    doc: 'station',
    pack: 'HANASO-CONTENT-PACK/1.0',
    chapter: chapter.slug,
    unit: sp.unit,
    station: Object.fromEntries(Object.entries(st).map(([k, v]) => [k, v === undefined ? null : v])),
    titleFa: sp.titleFa,
    objectiveFa: sp.objectiveFa,
    knowledge: {
      taughtHere: km.taughtHere,
      cumulativeBeforeCount: km.cumulativeBefore.length,
      cumulativeCount: km.cumulative.length,
    },
  };

  const parts: string[] = [];
  parts.push(`---
${toYaml(fm).trim()}
---

# ایستگاه ${faNum(st.order)} — ${sp.titleFa}

- نوع: \`${st.type}\` · هسته: ${st.core ? 'بله' : 'اختیاری'} · زمان: ~${faNum(st.estMinutes)}′
- هدف: ${sp.objectiveFa}
- پیش‌نیازها (محافظت‌شده): ${st.prerequisites.length ? st.prerequisites.map((p: string) => `\`${p}\``).join(' · ') : '—'}
- خطوط مکالمه: ${st.lineRefs.length > 0 ? st.lineRefs.map((l: string) => `\`${l}\``).join(' · ') : '—'}
- در این ایستگاه تدریس می‌شود: ${km.taughtHere.length ? km.taughtHere.map((t: string) => `\`${t}\``).join(' · ') : '—'}

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.
`);

  for (let i = 0; i < sp.blocks.length; i++) {
    const b = sp.blocks[i];
    parts.push(`\n${blockHeading(i, b)}\n`);
    if (b.kind === 'exercise') {
      parts.push(
        `\`\`\`yaml blk:${b.id}\n${toYaml({ kind: b.kind, id: b.id, exerciseIds: b.exerciseIds }).trim()}\n\`\`\`\n`,
      );
      (b.exercises as any[]).forEach((ex) => {
        const exExtra = ((ex.assessesConcepts as string[] | null) ?? []).filter((c) => c !== ex.targetConcept);
        parts.push(`\n### سؤال \`${ex.id}\` — ${ex.type} (${faType[ex.type] ?? ''}) · d${faNum(ex.difficulty)} · ${ex.assessmentRole}
\`\`\`yaml ex:${ex.id}
${toYaml(ex).trim()}
\`\`\`
- هدف: \`${ex.targetConcept}\`${exExtra.length ? ` + ${exExtra.map((c) => `\`${c}\``).join(' · ')}` : ''}
- صوت: ${audioSummary(ex.audio)}
- Hint (F2): ${ex.feedback?.f2HintFa ?? '—'}
`);
      });
      continue;
    }
    if (b.kind === 'vocab-card' || b.kind === 'expression-card') {
      parts.push(
        `\`\`\`yaml blk:${b.id}\n${toYaml(b).trim()}\n\`\`\`\n→ محتوای کامل در \`reference/${b.kind === 'vocab-card' ? 'vocabulary' : 'expressions'}.md\`\n`,
      );
      continue;
    }
    if (b.kind === 'kanji-card') {
      parts.push(`\`\`\`yaml blk:${b.id}\n${toYaml(b).trim()}\n\`\`\`\n→ حقایق کانجی در \`reference/kanji.md\`\n`);
      continue;
    }
    if (b.kind === 'dialogue-player') {
      parts.push(
        `\`\`\`yaml blk:${b.id}\n${toYaml(b).trim()}\n\`\`\`\n→ خطوط مکالمه در \`reference/dialogue.md\` — مواجهه، نه سؤال.\n`,
      );
      continue;
    }
    if (b.kind === 'rule-card') {
      const rows = (b.structureTable?.rows ?? []).map((r: string[]) => `| ${r.join(' | ')} |`).join('\n');
      parts.push(`\`\`\`yaml blk:${b.id}\n${toYaml(b).trim()}\n\`\`\`
${rows ? `\nجدول ساختار (dir=${b.structureTable?.dir ?? 'rtl'}):\n\n| ${b.structureTable.headers.join(' | ')} |\n| ${b.structureTable.headers.map(() => '---').join(' | ')} |\n${rows}\n` : ''}\n`);
      continue;
    }
    if (b.kind === 'example-set') {
      parts.push(`\`\`\`yaml blk:${b.id}\n${toYaml(b).trim()}\n\`\`\`\n`);
      continue;
    }
    if (b.kind === 'character-scene') {
      parts.push(`\`\`\`yaml blk:${b.id}\n${toYaml(b).trim()}\n\`\`\`
\nگام‌های صحنه:\n\n${(b.steps as any[])
        .map(
          (s, j) =>
            `${j + 1}. **${snap.characters[s.speaker]?.nameFa ?? s.speaker}**: ${s.ja}［${s.reading}］ — ${s.fa}${s.userReply ? `\n   - پاسخ کاربر (${s.userReply.kind})${s.userReply.chips ? ` — chips: ${s.userReply.chips.map((c: any) => `${c.ja}(\`${c.id}\`)`).join(' · ')}` : ''}` : ''}`,
        )
        .join('\n')}\n`);
      continue;
    }
    parts.push(`\`\`\`yaml blk:${b.id}\n${toYaml(b).trim()}\n\`\`\`\n`);
  }

  writeFileSync(path.join(PACK_DIR, 'stations', `${st.slug}.md`), parts.join(''), 'utf8');
}

/* --------------------------------------------------------------- combined file */

const SECTION_BEGIN = (p: string) => `<!-- ==== SECTION: ${p} ==== -->`;
const SECTION_END = `<!-- ==== /SECTION ==== -->`;
const combinedParts: string[] = [];
combinedParts.push(SECTION_BEGIN('README.md'));
combinedParts.push(readme);
combinedParts.push(SECTION_END);
combinedParts.push(SECTION_BEGIN('manifest.md'));
combinedParts.push(manifest);
combinedParts.push(SECTION_END);
for (const rf of [
  'vocabulary',
  'grammar',
  'expressions',
  'idioms',
  'kanji',
  'dialogue',
  'audio',
  'knowledge-map',
  'mastery-bank',
]) {
  combinedParts.push(SECTION_BEGIN(`reference/${rf}.md`));
  combinedParts.push(readFileSync(path.join(PACK_DIR, 'reference', `${rf}.md`), 'utf8'));
  combinedParts.push(SECTION_END);
}
for (const sp of stationPayloads) {
  const p = `stations/${(sp.station as any).slug}.md`;
  combinedParts.push(SECTION_BEGIN(p));
  combinedParts.push(readFileSync(path.join(PACK_DIR, 'stations', `${(sp.station as any).slug}.md`), 'utf8'));
  combinedParts.push(SECTION_END);
}
const combined = `# ${PROFILE.packTitle}

${SECTION_BEGIN('HEADER')}
- بسته: HANASO-CONTENT-PACK/1.0 · فصل: \`${chapter.slug}\`
- gitCommit: \`${gitCommit}\` · sourceDigest: \`${snap.meta.sourceDigest}\` · registryDigest: \`${snap.registry.digest}\` · payloadDigest: \`${payloadHash}\`
- این فایل = کل بسته در یک فایل (README + manifest + reference + ${faNum(stationPayloads.length)} ایستگاه). نشانه‌های \`SECTION\` برای شکافتن ماشینی است — آن‌ها را حذف نکن.
${SECTION_END}

${combinedParts.join('\n\n')}
`;
writeFileSync(path.join(PACK_DIR, PROFILE.combinedFile), combined, 'utf8');

/* payload copy for the validator */
writeFileSync(PAYLOAD_OUT, JSON.stringify(packPayload, null, 2), 'utf8');

/* ------------------------------------------------------------------ report */
console.log('PACK OK →', path.relative(REPO_ROOT, PACK_DIR));
console.log(
  'stations:',
  stationPayloads.length,
  '| exercises:',
  Object.keys(allExercises).length,
  '| payloadDigest:',
  payloadHash.slice(0, 16),
);
console.log('sourceDigest:', snap.meta.sourceDigest, '| git:', gitCommit.slice(0, 12));
