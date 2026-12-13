---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-06-hira-ba
  type: kana
  order: 6
  core: true
  prerequisites:
    - stn-kxp-05-hira-da
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hd4-row
  estMinutes: 11
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-ba
    - kn-rec-hira-bi
    - kn-rec-hira-bu
    - kn-rec-hira-be
    - kn-rec-hira-bo
titleFa: هیراگانا — ردیف ば
objectiveFa: پنج کانای ば び ぶ べ ぼ را می‌شناسی و می‌خوانی
knowledge:
  taughtHere:
    - glyph-ば
    - glyph-び
    - glyph-ぶ
    - glyph-べ
    - glyph-ぼ
    - hd4-row
    - hira-ba
    - hira-be
    - hira-bi
    - hira-bo
    - hira-bu
  cumulativeBeforeCount: 189
  cumulativeCount: 163
---

# ایستگاه ۶ — هیراگانا — ردیف ば

- نوع: `kana` · هسته: بله · زمان: ~۱۱′
- هدف: پنج کانای ば び ぶ べ ぼ را می‌شناسی و می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-05-hira-da`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ば` · `glyph-び` · `glyph-ぶ` · `glyph-べ` · `glyph-ぼ` · `hd4-row` · `hira-ba` · `hira-be` · `hira-bi` · `hira-bo` · `hira-bu`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-06-hira-ba-step-dakuten-ha` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-06-hira-ba-step-dakuten-ha
kind: rule-step
id: blk-stn-kxp-06-hira-ba-step-dakuten-ha
role: explain
titleFa: داکوتن ردیف は — همان قاعدهٔ آشنا
bodyFa: 'ردیف は هم مثل か و さ با ゛ واک‌دار می‌شود: は→ば، ひ→び، ふ→ぶ. قاعدهٔ جدیدی نیست — فقط سه صدای تازه با همان ゛.'
miniTable:
  headers:
    - بی‌واک
    - با ゛
    - واژه
  rows:
    - - は (ها)
      - ば (با)
      - かばん — کیف
    - - ひ (هی)
      - び (بی)
      - بعداً با یُوئون!
    - - ふ (فو)
      - ぶ (بو)
      - しんぶん — روزنامه
```

## بلوک 2 · `blk-stn-kxp-06-hira-ba-step-dakuten-ask` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-06-hira-ba-step-dakuten-ask
kind: rule-step
id: blk-stn-kxp-06-hira-ba-step-dakuten-ask
role: explain
titleFa: یک تمرین کوچک با ゛
bodyFa: 'حالا خودت امتحان کن: しんぶん (روزنامه) را با ば واک‌دار بخوان.'
ask:
  questionFa: «ぶ» چه صدایی دارد؟
  options:
    - id: a
      label: بو
    - id: b
      label: پو
    - id: c
      label: فو
  correctOptionId: a
  revealFa: درست! ふ + ゛ = ぶ. «پو» مال ゜ (هان‌داکوتن) است که بعداً می‌آید؛ «فو» خودِ ふ بدون ゛ است.
```

## بلوک 3 · `blk-stn-kxp-06-hira-ba-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-06-hira-ba-prereq
kind: rule-prereq
id: blk-stn-kxp-06-hira-ba-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: は
    readingFa: ها
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ば
    readingFa: با
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 4 · `blk-stn-kxp-06-hira-ba-card-hira-ba` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-ba
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-ba
kanaId: hira-ba
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-06-hira-ba-card-hira-bi` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-bi
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-bi
kanaId: hira-bi
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-06-hira-ba-card-hira-bu` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-bu
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-bu
kanaId: hira-bu
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-06-hira-ba-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-quiz-1
kind: exercise
id: blk-stn-kxp-06-hira-ba-quiz-1
exerciseIds:
  - ex-kxp-hd4-rec-1
```

### سؤال `ex-kxp-hd4-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd4-rec-1
op: keep
id: ex-kxp-hd4-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ba
assessesConcepts:
  - hira-ba
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ば
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «با»
  - id: b
    label: «ها»
  - id: c
    label: «بی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ は است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ び است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ば است — は با دو خطِ راست‌بالا. خوانشش «با» است.
  f2HintFa: は «وا/ها» — ば «با»؛ ゛ ه را واک‌دار می‌کند.
  f3ExplainFa: ば = «با» — همان は با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-ba
```
- هدف: `hira-ba`
- صوت: —
- Hint (F2): は «وا/ها» — ば «با»؛ ゛ ه را واک‌دار می‌کند.

## بلوک 8 · `blk-stn-kxp-06-hira-ba-card-hira-be` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-be
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-be
kanaId: hira-be
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-06-hira-ba-card-hira-bo` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-bo
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-bo
kanaId: hira-bo
showRomaji: false
```

## بلوک 10 · `blk-stn-kxp-06-hira-ba-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-quiz-2
kind: exercise
id: blk-stn-kxp-06-hira-ba-quiz-2
exerciseIds:
  - ex-kxp-hd4-rcl-1
  - ex-kxp-hd4-rcl-2
```

### سؤال `ex-kxp-hd4-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hd4-rcl-1
op: keep
id: ex-kxp-hd4-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-bi
assessesConcepts:
  - hira-bi
lineRef: null
difficulty: 1
promptFa: کانای «بی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: び
  - id: b
    label: ひ
  - id: c
    label: ば
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ひ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ば است — کانای دیگری از همین بسته با خوانشِ «با».
production: null
feedback:
  f1Fa: کانای «بی» این نیست — ひ با دو خطِ راست‌بالا.
  f2HintFa: ひ «هی» — び «بی»؛ ゛.
  f3ExplainFa: «بی» = び.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-bi
```
- هدف: `hira-bi`
- صوت: —
- Hint (F2): ひ «هی» — び «بی»؛ ゛.

### سؤال `ex-kxp-hd4-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd4-rcl-2
op: keep
id: ex-kxp-hd4-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-bu
assessesConcepts:
  - hira-bu
lineRef: null
difficulty: 2
promptFa: کانای «بو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぶ
  - id: b
    label: ふ
  - id: c
    label: ば
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ふ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ば است — کانای دیگری از همین بسته با خوانشِ «با».
production: null
feedback:
  f1Fa: کانای «بو» این نیست — ふ با دو خطِ راست‌بالا.
  f2HintFa: ふ «فو» — ぶ «بو»؛ ゛.
  f3ExplainFa: «بو» = ぶ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-bu
```
- هدف: `hira-bu`
- صوت: —
- Hint (F2): ふ «فو» — ぶ «بو»؛ ゛.

## بلوک 11 · `blk-stn-kxp-06-hira-ba-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-06-hira-ba-apply
kind: example-set
id: blk-stn-kxp-06-hira-ba-apply
examples:
  - id: ex-stn-kana-hd4-apply-0
    role: reading
    ja: ぼうし
    reading: بووشی
    fa: کلاه
    whyFa: 'بویِ واک‌دار با کشش: ほ+゛+う = ぼう.'
```

## بلوک 12 · `blk-stn-kxp-06-hira-ba-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-dec
kind: exercise
id: blk-stn-kxp-06-hira-ba-dec
exerciseIds:
  - ex-kxp-hd4-dec-1
  - ex-kxp-hd4-dec-2
```

### سؤال `ex-kxp-hd4-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd4-dec-1
op: keep
id: ex-kxp-hd4-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کیف'
promptJa: かばん
promptJaReading: کابان
audio: null
audioLineRef: null
options:
  - id: a
    label: «کابان»
  - id: b
    label: «کاهان»
  - id: c
    label: «کاپان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ば」 واک‌دار است («با»)، نه «ها».
  c: دو خطِ ゛ «ب» می‌سازد، نه «پا» — به شکل علامت دقت کن.
production: null
feedback:
  f1Fa: «کابان» — واژه‌ی کیف.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: かばん = «کابان» (کیف).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hd4-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd4-dec-2
op: keep
id: ex-kxp-hd4-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: روزنامه'
promptJa: しんぶん
promptJaReading: شیمبون
audio: null
audioLineRef: null
options:
  - id: a
    label: «شیمبون»
  - id: b
    label: «شین‌فون»
  - id: c
    label: «شیم‌بُون»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぶ」 واک‌دار است («بو»)، نه «فو».
  c: 「ん」 پیش از ぶ «م» می‌شود؛ کششِ «بو» ندارد.
production: null
feedback:
  f1Fa: «شیم‌بون» — واژه‌ی روزنامه.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: しんぶん = «شیم‌بون» (روزنامه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 13 · `blk-stn-kxp-06-hira-ba-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-lis
kind: exercise
id: blk-stn-kxp-06-hira-ba-lis
exerciseIds:
  - ex-kxp-hd4-lis-1
```

### سؤال `ex-kxp-hd4-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hd4-lis-1
op: keep
id: ex-kxp-hd4-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: かばん
promptJaReading: کابان
audio: null
audioLineRef: null
options:
  - id: a
    label: かばん
  - id: b
    label: かはん
  - id: c
    label: かまん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «かはん» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده かばん است.
  c: 「かまん» م را با ば اشتباه گرفته — واژهٔ شنیده‌شده かばん است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd4-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 14 · `blk-stn-kxp-06-hira-ba-routed` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-routed
kind: exercise
id: blk-stn-kxp-06-hira-ba-routed
exerciseIds:
  - ex-kana-p4-rec-fu2
  - ex-kana-p3-dec-kaban
  - ex-kana-p3-dec-shinbun
  - ex-kana-p3-lis-ba
  - ex-kana-p4-rec-bo
```

### سؤال `ex-kana-p4-rec-fu2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kana-p4-rec-fu2
op: keep
id: ex-kana-p4-rec-fu2
type: kana-recall
targetSkill: vocab
targetConcept: hira-fu
assessesConcepts:
  - hira-fu
lineRef: null
difficulty: 2
promptFa: کانای «فو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ふ
  - id: b
    label: ほ
  - id: c
    label: ぶ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ほ» «هُ» است — چهار خط؛ ふ ابرمانند.
  c: 「ぶ» «بو» است — ふ با ゛؛ این بی‌علامت است.
production: null
feedback:
  f1Fa: به شکل کلی نگاه کن — ابرمانند است؟
  f2HintFa: کانای «فو» ابرِ دوکوچه است — گزینهٔ 「ほ」 را حذف کن؛ آن خطی است.
  f3ExplainFa: この 「ふ」 است — ابرِ دوکوچه با خوانش «فو».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-ba
```
- هدف: `hira-fu`
- صوت: —
- Hint (F2): کانای «فو» ابرِ دوکوچه است — گزینهٔ 「ほ」 را حذف کن؛ آن خطی است.

### سؤال `ex-kana-p3-dec-kaban` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p3-dec-kaban
op: keep
id: ex-kana-p3-dec-kaban
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-ha
  - hira-ba
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کیف'
promptJa: かばん
promptJaReading: کابان
audio: null
audioLineRef: null
options:
  - id: a
    label: «کابان»
  - id: b
    label: «کاهان»
  - id: c
    label: «کامان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ば» با ゛ «با» است — は بی‌علامت «ها» می‌شد.
  c: 「ば» خوانش «با» دارد؛ ま «ما» است — به حلقهٔ ま دقت کن.
production: null
feedback:
  f1Fa: به نشان ゛ روی کانای وسط نگاه کن.
  f2HintFa: کانای وسط ば («با») است — گزینهٔ «کاهان» را حذف کن؛ آن は بی‌علامت می‌خواهد.
  f3ExplainFa: かばん = «کابان» (کیف) — は + ゛ = ば «با».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-step-dakuten-ha
```
- هدف: `kana-orientation` + `hira-ha` · `hira-ba`
- صوت: —
- Hint (F2): کانای وسط ば («با») است — گزینهٔ «کاهان» را حذف کن؛ آن は بی‌علامت می‌خواهد.

### سؤال `ex-kana-p3-dec-shinbun` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p3-dec-shinbun
op: keep
id: ex-kana-p3-dec-shinbun
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-shi
  - hira-n
  - hira-bu
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: روزنامه'
promptJa: しんぶん
promptJaReading: شیمبون
audio: null
audioLineRef: null
options:
  - id: a
    label: «شیمبون»
  - id: b
    label: «شینفون»
  - id: c
    label: «شینمون»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぶ» = ふ + ゛ «بو» است؛ ふ بی‌علامت «فو» می‌شد.
  c: 「ぶ» از ردیف «ه» است؛ む «مو» — به شکل این دو دقت کن.
production: null
feedback:
  f1Fa: به نشان ゛ روی کانای سوم نگاه کن.
  f2HintFa: کانای سوم ぶ («بو») است — گزینهٔ «شینفون» را حذف کن؛ آن ふ بی‌علامت می‌خواهد.
  f3ExplainFa: しんぶん = «شیمبون» (روزنامه) — ふ + ゛ = ぶ «بو»؛ 「ん» قبل از «ب» مثل «م» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-step-dakuten-ask
```
- هدف: `kana-orientation` + `hira-shi` · `hira-n` · `hira-bu`
- صوت: —
- Hint (F2): کانای سوم ぶ («بو») است — گزینهٔ «شینفون» را حذف کن؛ آن ふ بی‌علامت می‌خواهد.

### سؤال `ex-kana-p3-lis-ba` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-p3-lis-ba
op: keep
id: ex-kana-p3-lis-ba
type: kana-listening
targetSkill: vocab
targetConcept: hira-ha
assessesConcepts:
  - hira-ha
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ば
  - id: b
    label: は
  - id: c
    label: ま
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「は» بی‌علامت «ها» است — شنیده‌شده «با» بود.
  c: 「ま» صدای «ما» است — شنیده‌شده «با» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «با» بود — دوباره پخش کن.
  f2HintFa: صدا واک‌دار («ب») بود — گزینهٔ 「ま」 را حذف کن.
  f3ExplainFa: 「ば」 = は + ゛ با خوانش «با» — پخشش کن و نشان ゛ را ببین.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-step-dakuten-ha
```
- هدف: `hira-ha`
- صوت: —
- Hint (F2): صدا واک‌دار («ب») بود — گزینهٔ 「ま」 را حذف کن.

### سؤال `ex-kana-p4-rec-bo` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲ · practice
```yaml ex:ex-kana-p4-rec-bo
op: keep
id: ex-kana-p4-rec-bo
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ho
assessesConcepts:
  - hira-ho
lineRef: null
difficulty: 2
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぼ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «بُ»
  - id: b
    label: «پُ»
  - id: c
    label: «هُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: گزینهٔ «پ» علامت دیگری می‌خواهد؛ اینجا دو خطِ ゛ است = «ب».
  c: 「ほ» بی‌علامت «هُ» است؛ نشانِ ゛ آن را واک‌دار می‌کند.
production: null
feedback:
  f1Fa: به نشان بالای کانا نگاه کن — دو خط یا دایره؟
  f2HintFa: دو خطِ ゛ «ب» می‌سازد — گزینهٔ «پُ» را حذف کن؛ آن یک علامت دیگر می‌خواهد.
  f3ExplainFa: ぼ = ほ + ゛ = «بُ» — دو خطِ ゛ یعنی «ب».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-ba
```
- هدف: `hira-ho`
- صوت: —
- Hint (F2): دو خطِ ゛ «ب» می‌سازد — گزینهٔ «پُ» را حذف کن؛ آن یک علامت دیگر می‌خواهد.

## بلوک 15 · `blk-stn-kxp-06-hira-ba-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-06-hira-ba-wrapup
kind: wrap-up
id: blk-stn-kxp-06-hira-ba-wrapup
titleFa: جمع‌بندی — ردیف ば — داکوتنِ は行
itemsFa:
  - ردیف واک‌دارِ «با» را خواندی — با جفت‌های کمینه‌اش تمرینش کردی.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - 'واژه‌ی ぼうし را خواندی — بویِ واک‌دار با کشش: ほ+゛+う = ぼう.'
```
