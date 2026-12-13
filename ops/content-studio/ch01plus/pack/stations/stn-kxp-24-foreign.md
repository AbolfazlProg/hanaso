---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-24-foreign
  type: kana
  order: 24
  core: true
  prerequisites:
    - stn-kxp-23-yoon-mya-rya
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts: null
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: ترکیب‌های خارجی — ファ، ティ، ウィ، ヴ
objectiveFa: واج‌های کوچک خارجی را در وام‌واژه‌های رایج می‌خوانی و محدودیتشان را می‌فهمی
knowledge:
  taughtHere:
    - glyph-ァ
    - glyph-ィ
    - glyph-ヴ
    - mark-foreign-small
  cumulativeBeforeCount: 328
  cumulativeCount: 156
---

# ایستگاه ۲۴ — ترکیب‌های خارجی — ファ، ティ، ウィ، ヴ

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: واج‌های کوچک خارجی را در وام‌واژه‌های رایج می‌خوانی و محدودیتشان را می‌فهمی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-23-yoon-mya-rya`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ァ` · `glyph-ィ` · `glyph-ヴ` · `mark-foreign-small`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kana-kf-warmup` — exercise (تمرین)
```yaml blk:blk-stn-kana-kf-warmup
kind: exercise
id: blk-stn-kana-kf-warmup
exerciseIds:
  - ex-kana-kf-warm-2
  - ex-kana-kf-warm-1
```

### سؤال `ex-kana-kf-warm-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kana-kf-warm-2
op: keep
id: ex-kana-kf-warm-2
type: kana-recognition
targetSkill: vocab
targetConcept: kata-wa
assessesConcepts:
  - kata-wa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ワ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «وا»
  - id: b
    label: «فو»
  - id: c
    label: «کو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「フ» است — با «ワ» اشتباه‌پذیر است؛ درستش «فو».
  c: 「ク» صدای دیگری است.
production: null
feedback:
  f1Fa: این «ワ» است — وا با پا (ワ)؛ عضو ردیف وا. قاطی‌پذیرِ رایجش «フ» است.
  f2HintFa: ワ تا پایین ادامه دارد؛ フ نیمه‌کاره می‌ماند. همین نشانه، «ワ» را از «フ» جدا می‌کند.
  f3ExplainFa: 「ワ」 = «وا» — عضو ردیفِ わ در کاتاکانا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-wa`
- صوت: —
- Hint (F2): ワ تا پایین ادامه دارد؛ フ نیمه‌کاره می‌ماند. همین نشانه، «ワ» را از «フ» جدا می‌کند.

### سؤال `ex-kana-kf-warm-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-kf-warm-1
op: keep
id: ex-kana-kf-warm-1
type: kana-listening
targetSkill: vocab
targetConcept: kata-wo
assessesConcepts:
  - kata-wo
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ラ
  - id: b
    label: ン
  - id: c
    label: ヲ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ラ» صدای «را» است — شنیده‌شده «اُ» بود.
  b: «ン» صدای «ن» است — شنیده‌شده «اُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.
  f3ExplainFa: '「ヲ」 با خوانش «اُ» خوانده می‌شود (رومی‌جی: wo) — پخشش کن و شکلش را به خاطر بسپار.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-wo`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.

## بلوک 2 · `blk-stn-kana-kf-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kana-kf-prereq
kind: rule-prereq
id: blk-stn-kana-kf-prereq
titleFa: 'پیش از شروع: صداهایی که کانا ندارد'
items:
  - glyph: ァ
    readingFa: آ کوچک
    noteFa: مصوت کوچک — به صدای قبل می‌چسبد؛ مثل ゃ کوچک، ولی برای صداهای بیرونی.
  - glyph: ィ
    readingFa: ای کوچک
    noteFa: همان قاعده با مصوت i.
  - glyph: ヴ
    readingFa: وُ (vu)
    noteFa: ウ+゛ — نزدیک‌ترین صدای ژاپنی به «v».
```

## بلوک 3 · `blk-stn-kana-kf-step-fa` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kana-kf-step-fa
kind: rule-step
id: blk-stn-kana-kf-step-fa
role: notice
bodyFa: '«فایل»: ژاپنی «ف»ی جدا ندارد — フ + アِ کوچک آن را می‌سازد: ファ.'
word:
  ja: ファイル
  readingFa: فایل
  fa: فایل
  highlight:
    - ァ
  beats: 3
```

## بلوک 4 · `blk-stn-kana-kf-contrast-fa` — rule-contrast (اسلاید تقابل)
```yaml blk:blk-stn-kana-kf-contrast-fa
kind: rule-contrast
id: blk-stn-kana-kf-contrast-fa
titleFa: کوچک = چسبیده، بزرگ = جدا
a:
  ja: ファイル
  readingFa: فایل
  fa: با ァ کوچک — یک ضربهٔ «فا»
  highlight:
    - ァ
  beats: 3
b:
  ja: フアイル
  readingFa: فُو-آ-ی-رُ
  fa: این شکل واژه نیست — ア بزرگ جدا مانده (۴ ضربه)
  highlight:
    - ア
  beats: 4
ask:
  questionFa: کدام «فایل» است؟
  options:
    - id: a
      label: ファイル (با ァ کوچک)
    - id: b
      label: フアイル (با ア بزرگ)
  correctOptionId: a
  revealFa: 「ファ» یک ضربه است؛ 「フア» دو ضربهٔ جدا — همان قاعدهٔ یُوئون، این‌بار برای صداهای بیرونی.
```

## بلوک 5 · `blk-stn-kana-kf-step-ti` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kana-kf-step-ti
kind: rule-step
id: blk-stn-kana-kf-step-ti
role: notice
bodyFa: '«تیشّو»: «تی» در خط کانا نیست — テ + ィ کوچک آن را می‌سازد.'
word:
  ja: ティッシュ
  readingFa: تیشّو
  fa: دستمال کاغذی
  highlight:
    - ィ
  beats: 3
ask:
  questionFa: 'به همین قاعده: نوشتنِ «تی» در کلمهٔ «تیشو» چه چیزی لازم دارد؟'
  options:
    - id: a
      label: ای کوچک ィ بعد از テ
    - id: b
      label: هیچ — همان テ (مثل テスト)
  correctOptionId: a
  revealFa: درست — ティ = テ + ィ کوچک؛ صدای «تی» فشرده می‌شود.
```

## بلوک 6 · `blk-stn-kana-kf-step-vu` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kana-kf-step-vu
kind: rule-step
id: blk-stn-kana-kf-step-vu
role: notice
bodyFa: '«ویولین»: ヴ (ウ+゛) + アِ کوچک = ヴァ — نزدیک‌ترین ساختنی به «va».'
word:
  ja: ヴァイオリン
  readingFa: وایولین
  fa: ویولین
  highlight:
    - ヴ
  beats: 5
```

## بلوک 7 · `blk-stn-kxp-24-model` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-24-model
kind: example-set
id: blk-stn-kxp-24-model
examples:
  - id: rd-stn-kxp-24-0
    role: reading
    ja: ファイル
    reading: فایل
    fa: فایل
    pronFa: 'ファ یک مورا است: «فا».'
  - id: rd-stn-kxp-24-1
    role: reading
    ja: ティッシュ
    reading: تیشّو
    fa: دستمال کاغذی
    pronFa: 'ティ یک مورا است: «تی».'
```

## بلوک 8 · `blk-stn-kana-kf-guided` — exercise (تمرین)
```yaml blk:blk-stn-kana-kf-guided
kind: exercise
id: blk-stn-kana-kf-guided
exerciseIds:
  - ex-kana-kf-dec-1
  - ex-kana-kf-lis-1
```

### سؤال `ex-kana-kf-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-kf-dec-1
op: keep
id: ex-kana-kf-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: این واژه را بخوان
promptJa: ファイル
promptJaReading: فایل
audio: null
audioLineRef: null
options:
  - id: a
    label: «فایری»
  - id: b
    label: «فایل»
  - id: c
    label: «هایرو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: '「ル» را با 「リ» اشتباه گرفتی — آخرِ واژه «ru» است: فایل.'
  c: شکل 「フ» است نه 「ヘ» — «فـ» بخوان، نه «هـ».
production: null
feedback:
  f1Fa: '「ファ» را یک ضربه بخوان: «فا» — بعد 「イ» و 「ル».'
  f2HintFa: 'کانا به کانا بخوان: «فا»…'
  f3ExplainFa: 「ファイル» = «فایل» — ファ یک ضربه است (ترکیب خارجی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «فا»…

### سؤال `ex-kana-kf-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-kf-lis-1
op: keep
id: ex-kana-kf-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ファイル
promptJaReading: فایل (فایل)
audio: null
audioLineRef: null
options:
  - id: a
    label: フアイル
  - id: b
    label: ファイル
  - id: c
    label: ヴァイル
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: '「ア» بزرگ یعنی جدا — فُو/آ/ی/رُ (۴ ضربه). شنیده‌شده فشرده بود: ファ یک ضربه.'
  c: با «وُ» شروع شد (ヴァ — همان درس)؛ واژهٔ شنیده‌شده با «فُ» است (ファ).
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 9 · `blk-stn-kana-kf-rule-foreign` — rule-card (کارت قاعده)
```yaml blk:blk-stn-kana-kf-rule-foreign
kind: rule-card
id: blk-stn-kana-kf-rule-foreign
patternJa: ファ (۱ مورا) ≠ フア (۲ مورا)
titleFa: 'کارت مرجع: ترکیب خارجی'
bodyFa: 'صداهایی که کانا ندارد (f / ti / v) با مصوتِ کوچک ساخته می‌شوند: ファ・ティ・ヴァ. اندازهٔ کوچک همان فشردگی یُوئون است — این‌بار برای صداهای بیرونی.'
structureTable:
  headers:
    - ترکیب
    - خوانش
    - واژه
  rows:
    - - ファ
      - فا
      - ファイル (فایل)
    - - ティ
      - تی
      - ティッシュ (دستمال کاغذی)
    - - ヴァ
      - وَ
      - ヴァイオリン (ویولین)
persianBridgeFa: مثل فارسی که صداهای بیرونی را با همان حروف می‌نویسد، ژاپنی هم صدای بیرونی را با مصوتِ کوچک به کانای قبل می‌چسباند.
honestyLabelFa: ヴ کم‌رواج است — معادل رایج‌تر バイオリン (با «ب») است.
```

جدول ساختار (dir=rtl):

| ترکیب | خوانش | واژه |
| --- | --- | --- |
| ファ | فا | ファイル (فایل) |
| ティ | تی | ティッシュ (دستمال کاغذی) |
| ヴァ | وَ | ヴァイオリン (ویولین) |


## بلوک 10 · `blk-stn-kana-kf-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kana-kf-wrapup
kind: wrap-up
id: blk-stn-kana-kf-wrapup
titleFa: ترکیب خارجی — جمع‌بندی
itemsFa:
  - 'قاعدهٔ تازه: صدای بیرونی = مصوتِ کوچک (ァ ィ ゥ ェ ォ) + ヴ.'
  - ファ ≠ フア — کوچک یعنی چسبیده، همانند یُوئون.
  - 'واژه‌های تازهٔ خواندنی: ファイル، ティッシュ، ヴァイオリン.'
```
