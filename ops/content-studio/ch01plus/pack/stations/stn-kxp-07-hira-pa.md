---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-07-hira-pa
  type: kana
  order: 7
  core: true
  prerequisites:
    - stn-kxp-06-hira-ba
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hp1-row
    - kana-handakuten
  estMinutes: 12
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-pa
    - kn-rec-hira-pi
    - kn-rec-hira-pu
    - kn-rec-hira-pe
    - kn-rec-hira-po
titleFa: هیراگانا — ردیف ぱ و هان‌داکوتن ゜
objectiveFa: هان‌داکوتن ゜ و پنج کانای ぱ ぴ ぷ ぺ ぽ را می‌شناسی
knowledge:
  taughtHere:
    - glyph-ぱ
    - glyph-ぴ
    - glyph-ぷ
    - glyph-ぺ
    - glyph-ぽ
    - hira-pa
    - hira-pe
    - hira-pi
    - hira-po
    - hira-pu
    - hp1-row
    - kana-handakuten
    - mark-handakuten
  cumulativeBeforeCount: 200
  cumulativeCount: 165
---

# ایستگاه ۷ — هیراگانا — ردیف ぱ و هان‌داکوتن ゜

- نوع: `kana` · هسته: بله · زمان: ~۱۲′
- هدف: هان‌داکوتن ゜ و پنج کانای ぱ ぴ ぷ ぺ ぽ را می‌شناسی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-06-hira-ba`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ぱ` · `glyph-ぴ` · `glyph-ぷ` · `glyph-ぺ` · `glyph-ぽ` · `hira-pa` · `hira-pe` · `hira-pi` · `hira-po` · `hira-pu` · `hp1-row` · `kana-handakuten` · `mark-handakuten`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-07-hira-pa-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-07-hira-pa-prereq
kind: rule-prereq
id: blk-stn-kxp-07-hira-pa-prereq
titleFa: 'یادآوری: قاعدهٔ هان‌داکوتن ゜ (فصل ۰۱)'
items:
  - glyph: は
    readingFa: ها
    noteFa: بی‌واک — بدون دایره.
  - glyph: ぱ
    readingFa: پا
    noteFa: با ゜ «پ» می‌شود — دایره، نه دو خط.
```

## بلوک 2 · `blk-stn-kxp-07-hira-pa-card-hira-pa` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-pa
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-pa
kanaId: hira-pa
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-07-hira-pa-card-hira-pi` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-pi
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-pi
kanaId: hira-pi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-07-hira-pa-card-hira-pu` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-pu
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-pu
kanaId: hira-pu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-07-hira-pa-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-quiz-1
kind: exercise
id: blk-stn-kxp-07-hira-pa-quiz-1
exerciseIds:
  - ex-kxp-hp1-rec-1
```

### سؤال `ex-kxp-hp1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hp1-rec-1
op: keep
id: ex-kxp-hp1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぱ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پا»
  - id: b
    label: «ها»
  - id: c
    label: «پی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ は است — بدون دایره. ゜ را روی کانای «پ» ببین.
  c: این خوانشِ ぴ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ぱ است — は با دایرهٔ ゜. خوانشش «پا» است.
  f2HintFa: 'فقط ゜ فرق دارد: は «ها» — ぱ «پا»؛ دایره، نه دو خط.'
  f3ExplainFa: ぱ = «پا» — همان は با ゜.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-card-hira-pa
```
- هدف: `hira-pa`
- صوت: —
- Hint (F2): فقط ゜ فرق دارد: は «ها» — ぱ «پا»؛ دایره، نه دو خط.

## بلوک 6 · `blk-stn-kxp-07-hira-pa-step-sanpo` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-07-hira-pa-step-sanpo
kind: rule-step
id: blk-stn-kxp-07-hira-pa-step-sanpo
role: notice
bodyFa: '«پیاده‌روی»: سامپو. ぽ = ほ+゜ — دایرهٔ کوچک بالای گلیف، نه دو خطِ ゛.'
word:
  ja: さんぽ
  readingFa: سامپو
  fa: پیاده‌روی
  highlight:
    - ぽ
  beats: 3
```

## بلوک 7 · `blk-stn-kxp-07-hira-pa-contrast-ba-pa` — rule-contrast (اسلاید تقابل)
```yaml blk:blk-stn-kxp-07-hira-pa-contrast-ba-pa
kind: rule-contrast
id: blk-stn-kxp-07-hira-pa-contrast-ba-pa
titleFa: دو خط در برابر دایره
a:
  ja: ば
  readingFa: با
  fa: با ゛ (دو خط) — صدای «ب»
  highlight: []
  beats: 1
b:
  ja: ぱ
  readingFa: پا
  fa: با ゜ (دایره) — صدای «پ»
  highlight: []
  beats: 1
ask:
  questionFa: کدام «پ» است؟
  options:
    - id: a
      label: ば
    - id: b
      label: ぱ
  correctOptionId: b
  revealFa: دایره ゜ = پ؛ دو خط ゛ = ب. فقط ردیف は این دایره را می‌گیرد.
```

## بلوک 8 · `blk-stn-kxp-07-hira-pa-step-concept` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-07-hira-pa-step-concept
kind: rule-step
id: blk-stn-kxp-07-hira-pa-step-concept
role: explain
titleFa: هان‌داکوتن ゜
bodyFa: 'ردیف は سه حالت دارد: بی‌علامت (هـ)، دو خط ゛ (ب)، دایرهٔ ゜ (پ) — مثل ه/ب/پ فارسی. دایره فقط برای همین ردیف است: «か゜» نداریم.'
miniTable:
  headers:
    - شکل
    - علامت
    - صدا
    - مثال
  rows:
    - - は
      - بی‌علامت
      - هـ
      - ほん (کتاب)
    - - ば
      - ゛ دو خط
      - ب
      - —
    - - ぱ
      - ゜ دایره
      - پ
      - さんぽ (پیاده‌روی)
```

## بلوک 9 · `blk-stn-kxp-07-hira-pa-card-hira-pe` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-pe
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-pe
kanaId: hira-pe
showRomaji: false
```

## بلوک 10 · `blk-stn-kxp-07-hira-pa-card-hira-po` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-po
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-po
kanaId: hira-po
showRomaji: false
```

## بلوک 11 · `blk-stn-kxp-07-hira-pa-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-quiz-2
kind: exercise
id: blk-stn-kxp-07-hira-pa-quiz-2
exerciseIds:
  - ex-kxp-hp1-rec-2
```

### سؤال `ex-kxp-hp1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hp1-rec-2
op: keep
id: ex-kxp-hp1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pe
assessesConcepts:
  - hira-pe
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぺ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پِ»
  - id: b
    label: «هِ»
  - id: c
    label: «پو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این へ است — بدون دایره. ゜ را روی کانای «پ» ببین.
  c: این ぷ است — کانای دیگری از همین بسته (مورای او).
production: null
feedback:
  f1Fa: این ぺ است — へ با دایرهٔ ゜. خوانشش «پِ» است.
  f2HintFa: 'فقط ゜ فرق دارد: へ «هِ» — ぺ «پِ».'
  f3ExplainFa: ぺ = «پِ» — همان へ با ゜.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-card-hira-pe
```
- هدف: `hira-pe`
- صوت: —
- Hint (F2): فقط ゜ فرق دارد: へ «هِ» — ぺ «پِ».

## بلوک 12 · `blk-stn-kxp-07-hira-pa-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-rcl
kind: exercise
id: blk-stn-kxp-07-hira-pa-rcl
exerciseIds:
  - ex-kxp-hp1-rcl-1
  - ex-kxp-hp1-rcl-2
```

### سؤال `ex-kxp-hp1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hp1-rcl-1
op: keep
id: ex-kxp-hp1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-pi
assessesConcepts:
  - hira-pi
lineRef: null
difficulty: 2
promptFa: کانای «پی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぴ
  - id: b
    label: ひ
  - id: c
    label: ぱ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ひ است — بدون دایره. دایرهٔ ゜ را ببین.
  c: این ぱ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «پی» این نیست — ひ بدون دایره.
  f2HintFa: ひ «هی» — ぴ «پی»؛ فقط دایرهٔ کوچک ゜.
  f3ExplainFa: «پی» = ぴ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-card-hira-pi
```
- هدف: `hira-pi`
- صوت: —
- Hint (F2): ひ «هی» — ぴ «پی»؛ فقط دایرهٔ کوچک ゜.

### سؤال `ex-kxp-hp1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hp1-rcl-2
op: keep
id: ex-kxp-hp1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-pu
assessesConcepts:
  - hira-pu
lineRef: null
difficulty: 2
promptFa: کانای «پو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぷ
  - id: b
    label: ふ
  - id: c
    label: ぱ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ふ است — بدون دایره. دایرهٔ ゜ را ببین.
  c: این ぱ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «پو» این نیست — ふ بدون دایره.
  f2HintFa: ふ «فو» — ぷ «پو»؛ دایرهٔ کوچک ゜.
  f3ExplainFa: «پو» = ぷ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-card-hira-pu
```
- هدف: `hira-pu`
- صوت: —
- Hint (F2): ふ «فو» — ぷ «پو»؛ دایرهٔ کوچک ゜.

## بلوک 13 · `blk-stn-kxp-07-hira-pa-rule-handakuten` — rule-card (کارت قاعده)
```yaml blk:blk-stn-kxp-07-hira-pa-rule-handakuten
kind: rule-card
id: blk-stn-kxp-07-hira-pa-rule-handakuten
patternJa: は → ば (゛) → ぱ (゜)
titleFa: 'کارت مرجع: هان‌داکوتن ゜'
bodyFa: 'ردیف 「は» سه حالت دارد: بی‌علامت (هـ)، با دو خطِ ゛ (ب)، و با دایرهٔ کوچک ゜ (پ) — دقیقاً مثل ه/ب/پ فارسی. خط رایجِ خطا: ゛ و ゜ را قاطی کردن.'
structureTable:
  headers:
    - شکل
    - علامت
    - صدا
    - مثال
  rows:
    - - は
      - بی‌علامت
      - هـ
      - ほん (کتاب)
    - - ば
      - ゛ دو خط
      - ب
      - —
    - - ぱ
      - ゜ دایره
      - پ
      - ぱん (نان)، さんぽ (پیاده‌روی)
persianBridgeFa: 'سه‌گانهٔ ه/ب/پ را از فارسی می‌دانی — فقط یاد بگیر کدام علامت کدام است: دو خط = ب، دایره = پ.'
honestyLabelFa: —
```

جدول ساختار (dir=rtl):

| شکل | علامت | صدا | مثال |
| --- | --- | --- | --- |
| は | بی‌علامت | هـ | ほん (کتاب) |
| ば | ゛ دو خط | ب | — |
| ぱ | ゜ دایره | پ | ぱん (نان)، さんぽ (پیاده‌روی) |


## بلوک 14 · `blk-stn-kxp-07-hira-pa-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-07-hira-pa-apply
kind: example-set
id: blk-stn-kxp-07-hira-pa-apply
examples:
  - id: ex-stn-kana-hp1-apply-0
    role: reading
    ja: ぱん
    reading: پان
    fa: نان
    whyFa: ぱ با ゜ آغاز می‌کند — «پ»، نه «ه» و نه «ب».
  - id: ex-stn-kana-hp1-apply-1
    role: reading
    ja: えんぴつ
    reading: اِمپیتسو
    fa: مداد
    whyFa: 'در میان واژه: え+ん+ぴ+つ — چهار ضربه.'
    pronFa: به دایرهٔ ゜ روی ぴ دقت کن — اگر دو خطِ ゛ بود «بِ» می‌شد (えんびつ را در ردیف ば خواندی).
```

## بلوک 15 · `blk-stn-kxp-07-hira-pa-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-dec
kind: exercise
id: blk-stn-kxp-07-hira-pa-dec
exerciseIds:
  - ex-kxp-hp1-dec-1
```

### سؤال `ex-kxp-hp1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hp1-dec-1
op: keep
id: ex-kxp-hp1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hp1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: نان'
promptJa: ぱん
promptJaReading: پان
audio: null
audioLineRef: null
options:
  - id: a
    label: «پان»
  - id: b
    label: «هان»
  - id: c
    label: «بان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぱ」 دایرهٔ ゜ دارد («پا»)، نه «ها».
  c: 'دو خطِ ゛ «ب» می‌سازد (ردیف ば) — اینجا دایره است: «پ».'
production: null
feedback:
  f1Fa: «پان» — واژهٔ نان — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ぱ+ん — «پا・ن» دو ضربه.'
  f3ExplainFa: ぱん = «پان» (نان).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-apply
```
- هدف: `hp1-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: ぱ+ん — «پا・ن» دو ضربه.

## بلوک 16 · `blk-stn-kxp-07-hira-pa-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-lis
kind: exercise
id: blk-stn-kxp-07-hira-pa-lis
exerciseIds:
  - ex-kxp-hp1-lis-1
```

### سؤال `ex-kxp-hp1-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hp1-lis-1
op: keep
id: ex-kxp-hp1-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hp1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ぱんだ
promptJaReading: پاندا
audio: null
audioLineRef: null
options:
  - id: a
    label: ぱんだ
  - id: b
    label: はんだ
  - id: c
    label: ばんだ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「はんだ» دایره ندارد — «هاندا» بود، نه «پاندا».
  c: 「ばんだ» دو خطِ ゛ دارد — «باندا» بود، نه «پاندا»؛ واژهٔ شنیده‌شده با دایره بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hp1-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 17 · `blk-stn-kxp-07-hira-pa-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-indep
kind: exercise
id: blk-stn-kxp-07-hira-pa-indep
exerciseIds:
  - ex-kxp-hp1-dec-2
```

### سؤال `ex-kxp-hp1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-hp1-dec-2
op: keep
id: ex-kxp-hp1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hp1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: پیشرفت'
promptJa: しんぽ
promptJaReading: شین‌پو
audio: null
audioLineRef: null
options:
  - id: a
    label: «شین‌پو»
  - id: b
    label: «شین‌هو»
  - id: c
    label: «شین‌بو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぽ» دایرهٔ ゜ دارد («پو»)، نه «هو».
  c: دو خطِ ゛ «ب» می‌داد — اینجا دایره است؛ «شین‌پو».
production: null
feedback:
  f1Fa: «شین‌پو» — واژهٔ پیشرفت.
  f2HintFa: 'مورا به مورا: し・ん・ぽ — سه ضربه؛ ゜ روی ぽ را ببین.'
  f3ExplainFa: しんぽ = «شین‌پو» (پیشرفت).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hp1-row`
- صوت: —
- Hint (F2): مورا به مورا: し・ん・ぽ — سه ضربه؛ ゜ روی ぽ را ببین.

## بلوک 18 · `blk-stn-kxp-07-hira-pa-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-07-hira-pa-wrapup
kind: wrap-up
id: blk-stn-kxp-07-hira-pa-wrapup
titleFa: جمع‌بندی — ردیف ぱ — هان‌داکوتن (゜)
itemsFa:
  - دایرهٔ کوچک ゜ صدای ه را به پ می‌رساند — سه‌گانهٔ は/ば/ぱ.
  - هر پنج کارتِ ردیف ぱ را همان‌جا با خواندنِ ساده و بعد فراخوانیِ کوتاه تثبیت کردی.
  - 'سه واژهٔ واقعی خواندی — ぱん (نان)، ぱんだ (پاندا) و تازه: しんぽ (پیشرفت).'
```

## بلوک 19 · `blk-stn-kxp-07-hira-pa-routed` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-routed
kind: exercise
id: blk-stn-kxp-07-hira-pa-routed
exerciseIds:
  - ex-kana-h15-asm-1
  - ex-kana-p4-dec-enpitsu
  - ex-kana-p4-rec-po
```

### سؤال `ex-kana-h15-asm-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h15-asm-1
op: keep
id: ex-kana-h15-asm-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: نان'
promptJa: ぱん
promptJaReading: پان
audio: null
audioLineRef: null
options:
  - id: a
    label: «بان»
  - id: b
    label: «پان»
  - id: c
    label: «هان»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ゜ (دایره) = پ، نه ب.
  c: 「は» بدون علامت = «هـ» است.
production: null
feedback:
  f1Fa: 'علامت دایره‌ای چیست: ゛ یا ゜؟'
  f2HintFa: دایره = پ.
  f3ExplainFa: 「ぱん」 = «پان» (نان) — ぱ = は+゜.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): دایره = پ.

### سؤال `ex-kana-p4-dec-enpitsu` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p4-dec-enpitsu
op: keep
id: ex-kana-p4-dec-enpitsu
type: kana-decode
targetSkill: vocab
targetConcept: kana-handakuten
assessesConcepts:
  - hira-n
  - hira-hi
  - hira-tsu
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: مداد'
promptJa: えんぴつ
promptJaReading: اِمپیتسو
audio: null
audioLineRef: null
options:
  - id: a
    label: «اِمپیتسو»
  - id: b
    label: «اِن‌پیتسو»
  - id: c
    label: «اِمپیتسُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دایره ゜ = «پ»؛ دو خط ゛ = «ب» — نشان را اشتباه گرفتی.
  c: 「つ» آخر «تسو» است — جا نینداز.
production: null
feedback:
  f1Fa: به نشان ぴ نگاه کن — دایره ゜ یا دو خط ゛؟
  f2HintFa: دایره ゜ «پ» می‌سازد — گزینهٔ «اِنبیتسو» را حذف کن؛ آن ゛ می‌خواهد.
  f3ExplainFa: えんぴつ = «اِمپیتسو» (مداد) — ひ + ゜ = ぴ «پی».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-step-sanpo
```
- هدف: `kana-handakuten` + `hira-n` · `hira-hi` · `hira-tsu`
- صوت: —
- Hint (F2): دایره ゜ «پ» می‌سازد — گزینهٔ «اِنبیتسو» را حذف کن؛ آن ゛ می‌خواهد.

### سؤال `ex-kana-p4-rec-po` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲ · practice
```yaml ex:ex-kana-p4-rec-po
op: keep
id: ex-kana-p4-rec-po
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ho
assessesConcepts:
  - hira-ho
lineRef: null
difficulty: 2
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぽ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پُ»
  - id: b
    label: «بُ»
  - id: c
    label: «هُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دو خط ゛ = «ب»؛ اینجا دایره ゜ است = «پ».
  c: 「ほ» بی‌علامت «هُ» است؛ نشان کوچک آن را عوض می‌کند.
production: null
feedback:
  f1Fa: به نشان بالای کانا نگاه کن — دو خط است یا دایره؟
  f2HintFa: دایره ゜ «پ» می‌سازد — گزینهٔ «هُ» را حذف کن؛ آن بی‌علامت است.
  f3ExplainFa: ぽ = ほ + ゜ = «پُ» — دایره ゜ = پ؛ دو خط ゛ = ب.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-step-sanpo
```
- هدف: `hira-ho`
- صوت: —
- Hint (F2): دایره ゜ «پ» می‌سازد — گزینهٔ «هُ» را حذف کن؛ آن بی‌علامت است.

## بلوک 20 · `blk-stn-kxp-07-hira-pa-h15-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-07-hira-pa-h15-wrapup
kind: wrap-up
id: blk-stn-kxp-07-hira-pa-h15-wrapup
titleFa: ردیف わ + قاعدهٔ هان‌داکوتن — جمع‌بندی
itemsFa:
  - 「わ» و «を» را خواندی؛ «を» در متن‌های امروز فقط نقش دستوری دارد.
  - پایان‌واکه‌ها را می‌شناسی و از ردیف‌های آینده باخبری — مسیر ادامه دارد.
  - حالا هر ۴۶ نشانهٔ پایهٔ هیراگانا را بلدی — آمادهٔ دو قاعدهٔ نگارشی آخر هستی.
```
