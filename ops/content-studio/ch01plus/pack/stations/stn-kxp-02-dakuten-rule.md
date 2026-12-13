---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-02-dakuten-rule
  type: kana
  order: 2
  core: true
  prerequisites:
    - stn-kxp-01-readiness
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - kana-dakuten
  estMinutes: 9
  estLoad: medium
  completion:
    kind: viewed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: قاعدهٔ داکوتن — ゛
objectiveFa: 'قاعدهٔ داکوتن را یک‌بار برای همیشه می‌فهمی: ک→گ، س→ز، ت→د، ه→ب'
knowledge:
  taughtHere:
    - glyph-が
    - glyph-ご
    - glyph-ざ
    - glyph-じ
    - glyph-ぞ
    - kana-dakuten
    - kana-hira-expansion
    - mark-dakuten
  cumulativeBeforeCount: 153
  cumulativeCount: 160
---

# ایستگاه ۲ — قاعدهٔ داکوتن — ゛

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: قاعدهٔ داکوتن را یک‌بار برای همیشه می‌فهمی: ک→گ، س→ز، ت→د، ه→ب
- پیش‌نیازها (محافظت‌شده): `stn-kxp-01-readiness`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-が` · `glyph-ご` · `glyph-ざ` · `glyph-じ` · `glyph-ぞ` · `kana-dakuten` · `kana-hira-expansion` · `mark-dakuten`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-02-dakuten-rule-warmup` — exercise (تمرین)
```yaml blk:blk-stn-kxp-02-dakuten-rule-warmup
kind: exercise
id: blk-stn-kxp-02-dakuten-rule-warmup
exerciseIds:
  - ex-kana-h5-warm-1
  - ex-kana-h5-warm-2
  - ex-kana-h5-warm-3
```

### سؤال `ex-kana-h5-warm-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h5-warm-1
op: keep
id: ex-kana-h5-warm-1
type: kana-listening
targetSkill: vocab
targetConcept: hira-sa
assessesConcepts:
  - hira-sa
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: す
  - id: b
    label: き
  - id: c
    label: さ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «す» صدای «سو» است — شنیده‌شده «سا» بود.
  b: «き» صدای «کی» است — شنیده‌شده «سا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.
  f3ExplainFa: «さ» با خوانش «سا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-sa`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.

### سؤال `ex-kana-h5-warm-2` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h5-warm-2
op: keep
id: ex-kana-h5-warm-2
type: kana-listening
targetSkill: vocab
targetConcept: hira-shi
assessesConcepts:
  - hira-shi
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: し
  - id: b
    label: せ
  - id: c
    label: さ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «せ» صدای «سه» است — شنیده‌شده «شی» بود.
  c: «さ» صدای «سا» است — شنیده‌شده «شی» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.
  f3ExplainFa: «し» با خوانش «شی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-shi`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.

### سؤال `ex-kana-h5-warm-3` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h5-warm-3
op: keep
id: ex-kana-h5-warm-3
type: kana-listening
targetSkill: vocab
targetConcept: hira-su
assessesConcepts:
  - hira-su
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さ
  - id: b
    label: す
  - id: c
    label: し
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «さ» صدای «سا» است — شنیده‌شده «سو» بود.
  c: «し» صدای «شی» است — شنیده‌شده «سو» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.
  f3ExplainFa: «す» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-su`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.

## بلوک 2 · `blk-stn-kxp-02-dakuten-rule-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-02-dakuten-rule-prereq
kind: rule-prereq
id: blk-stn-kxp-02-dakuten-rule-prereq
titleFa: 'پیش از شروع: صامت‌های بی‌واک'
items:
  - glyph: か
    readingFa: کا
    noteFa: 'دست روی گلویت بگو: «کا» — گلو نمی‌لرزد (بی‌واک).'
  - glyph: さ
    readingFa: سا
    noteFa: «سا» هم بی‌واک است — مثل س/ک فارسی.
```

## بلوک 3 · `blk-stn-kxp-02-dakuten-rule-step-gakusei` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-02-dakuten-rule-step-gakusei
kind: rule-step
id: blk-stn-kxp-02-dakuten-rule-step-gakusei
role: notice
bodyFa: 'این واژه «گاکوسِی» خوانده می‌شود — دانش‌آموز. گلیف اول か نیست: دو خطِ کوچک ゛ بالایش آن را واک‌دار کرده.'
word:
  ja: がくせい
  readingFa: گاکوسِی
  fa: دانش‌آموز
  highlight:
    - が
  beats: 4
```

## بلوک 4 · `blk-stn-kxp-02-dakuten-rule-contrast-koko` — rule-contrast (اسلاید تقابل)
```yaml blk:blk-stn-kxp-02-dakuten-rule-contrast-koko
kind: rule-contrast
id: blk-stn-kxp-02-dakuten-rule-contrast-koko
titleFa: فرق این دو واژه فقط یک ゛ است
a:
  ja: ここ
  readingFa: کوکو
  fa: اینجا
  highlight: []
  beats: 2
b:
  ja: ごご
  readingFa: گوگو
  fa: بعدازظهر
  highlight:
    - ごご
  beats: 2
ask:
  questionFa: 'هر دو دو ضربه دارند — گوش بده و نگاه کن: فرقشان چیست؟'
  options:
    - id: a
      label: یکی ゛ (دو خط کوچک) دارد
    - id: b
      label: یکی کشیده‌تر است
  correctOptionId: a
  revealFa: 'فقط ゛: ここ (اینجا) در برابر ごご (بعدازظهر). ゛ «ک» را «گ» می‌کند — معنا عوض می‌شود، طول‌ها یکی است.'
```

## بلوک 5 · `blk-stn-kxp-02-dakuten-rule-step-concept` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-02-dakuten-rule-step-concept
kind: rule-step
id: blk-stn-kxp-02-dakuten-rule-step-concept
role: explain
titleFa: داکوتن ゛
bodyFa: داکوتن ゛ دو خط کوچک است که بالای بعضی کاناها نوشته می‌شود و صدای همخوان را تغییر می‌دهد. برای نمونه، か با صدای /ka/ به が با صدای /ga/ تبدیل می‌شود. در این جفت، /k/ بی‌واک است و /g/ واک‌دار؛ یعنی در تولید /g/ تارهای صوتی می‌لرزند. پس با صدای متفاوتی روبه‌رو هستیم، نه فقط شکل دیگری از همان صدا.
miniTable:
  headers:
    - شکل پایه
    - با داکوتن
    - تغییر همخوان
  rows:
    - - か — /ka/
      - が — /ga/
      - /k/ بی‌واک → /g/ واک‌دار
    - - さ — /sa/
      - ざ — /za/
      - /s/ بی‌واک → /z/ واک‌دار
    - - し — /shi/
      - じ — /ji/
      - همخوان آغازین به صدای /j/ ژاپنی تغییر می‌کند.
```

## بلوک 6 · `blk-stn-kxp-02-dakuten-rule-step-kazoku` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-02-dakuten-rule-step-kazoku
kind: rule-step
id: blk-stn-kxp-02-dakuten-rule-step-kazoku
role: notice
bodyFa: 'این‌بار فقط یک گلیف واک‌دار شده: そ → ぞ. اگر ゛ را نبینی، «کاسوکو» می‌خوانی — واژه‌ای که وجود ندارد.'
word:
  ja: かぞく
  readingFa: کازوکُ
  fa: خانواده
  highlight:
    - ぞ
  beats: 3
ask:
  questionFa: در かぞく، کانای か با ゛ چه صدایی پیدا می‌کند؟
  options:
    - id: a
      label: «کا» — بی‌تغییر
    - id: b
      label: «گا» — واک‌دار
    - id: c
      label: «ها»
  correctOptionId: b
  revealFa: 'دو خط ゛ صامتِ «ک» را واک‌دار می‌کند: か→が. پس かぞく «کازوکُ» خوانده می‌شود — خانواده.'
```

## بلوک 7 · `blk-stn-kxp-02-dakuten-rule-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-02-dakuten-rule-apply
kind: example-set
id: blk-stn-kxp-02-dakuten-rule-apply
examples:
  - id: ex-stn-kana-h5-apply-0
    role: varied
    ja: かぞく
    reading: کازوکُ
    fa: خانواده
    whyFa: 'واک‌دار در پایان واژه: か+゛ = が؛ こ+゛ = ご.'
```

## بلوک 8 · `blk-stn-kxp-02-demo` — exercise (تمرین)
```yaml blk:blk-stn-kxp-02-demo
kind: exercise
id: blk-stn-kxp-02-demo
exerciseIds:
  - ex-kxp-02-disc-1
  - ex-kxp-02-disc-2
```

### سؤال `ex-kxp-02-disc-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-02-disc-1
op: keep
id: ex-kxp-02-disc-1
type: kana-recognition
targetSkill: vocab
targetConcept: kana-dakuten
assessesConcepts:
  - kana-dakuten
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: が
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کا»
  - id: b
    label: «گا»
  - id: c
    label: «نا»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کا» صدای کانای دیگری است.
  c: «نا» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «が» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «が» با خوانش «گا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-dakuten`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-02-disc-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-02-disc-2
op: keep
id: ex-kxp-02-disc-2
type: kana-recognition
targetSkill: vocab
targetConcept: kana-dakuten
assessesConcepts:
  - kana-dakuten
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ざ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سا»
  - id: b
    label: «تا»
  - id: c
    label: «زا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سا» صدای کانای دیگری است.
  b: «تا» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ざ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ざ» با خوانش «زا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-dakuten`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 9 · `blk-stn-kxp-02-dakuten-rule-rule-dakuten` — rule-card (کارت قاعده)
```yaml blk:blk-stn-kxp-02-dakuten-rule-rule-dakuten
kind: rule-card
id: blk-stn-kxp-02-dakuten-rule-rule-dakuten
patternJa: か→が · さ→ざ
titleFa: 'کارت مرجع: داکوتن ゛'
bodyFa: 'داکوتن (゛) دو خط کوچک است که روی بعضی کاناها نوشته می‌شود. این نشانه در خانواده‌های مشخص، همخوان را به صورت واک‌دارِ آن تبدیل می‌کند. در این ایستگاه فقط جفت か→が را یاد می‌گیری: /k/ بی‌واک به /g/ واک‌دار تبدیل می‌شود.'
structureTable:
  headers:
    - بی‌واک
    - با ゛ (واک‌دار)
    - جفت فارسی
  rows:
    - - か (کا)
      - が (گا)
      - ک / گ
    - - さ (سا)
      - ざ (زا)
      - س / ز
    - - ここ (کوکو — اینجا)
      - ごご (گوگو — بعدازظهر)
      - جفت کمینه‌ای واقعی!
persianBridgeFa: برای حس‌کردن تفاوت واک‌داری، دستت را روی گلو بگذار و /k/ و /g/ را پشت سر هم بگو. هنگام /g/ باید لرزش تارهای صوتی را حس کنی. تلفظ ژاپنی را با صوت الگو بگیر.
honestyLabelFa: در این ایستگاه فقط الگوی K→G آموزش داده می‌شود؛ شکل‌های دیگر داکوتن در ایستگاه‌های جداگانه تمرین می‌شوند.
```

جدول ساختار (dir=rtl):

| بی‌واک | با ゛ (واک‌دار) | جفت فارسی |
| --- | --- | --- |
| か (کا) | が (گا) | ک / گ |
| さ (سا) | ざ (زا) | س / ز |
| ここ (کوکو — اینجا) | ごご (گوگو — بعدازظهر) | جفت کمینه‌ای واقعی! |


## بلوک 10 · `blk-stn-kxp-02-dakuten-rule-routed` — exercise (تمرین)
```yaml blk:blk-stn-kxp-02-dakuten-rule-routed
kind: exercise
id: blk-stn-kxp-02-dakuten-rule-routed
exerciseIds:
  - ex-kana-h5-lis-1
```

### سؤال `ex-kana-h5-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h5-lis-1
op: keep
id: ex-kana-h5-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: ここ
  - id: b
    label: ごご
  - id: c
    label: こご
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این «کوکو» بود — بی‌واک. واژهٔ شنیده‌شده واک‌دار است.
  c: فقط «گو» اول واک‌دار بود؛ واژهٔ شنیده‌شده هر دو واک‌دار است.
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

## بلوک 11 · `blk-stn-kxp-02-dakuten-rule-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-02-dakuten-rule-wrapup
kind: wrap-up
id: blk-stn-kxp-02-dakuten-rule-wrapup
titleFa: قاعدهٔ داکوتن — جمع‌بندی
itemsFa:
  - داکوتن ゛ همخوان بعضی کاناها را به جفت واک‌دار آن تبدیل می‌کند.
  - در نمونهٔ این ایستگاه، か با صدای /ka/ به が با صدای /ga/ تبدیل می‌شود.
  - داکوتن بخشی از نوشتار است؛ هنگام خواندن نباید آن را جداگانه تلفظ کنی.
```
