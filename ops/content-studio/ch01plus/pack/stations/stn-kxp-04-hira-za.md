---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-04-hira-za
  type: kana
  order: 4
  core: true
  prerequisites:
    - stn-kxp-03-hira-ga
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hd2-row
  estMinutes: 12
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-za
    - kn-rec-hira-ji
    - kn-rec-hira-zu
    - kn-rec-hira-ze
    - kn-rec-hira-zo
titleFa: هیراگانا — ردیف ざ
objectiveFa: پنج کانای ざ じ ず ぜ ぞ را می‌شناسی؛ じ «جی» خوانده می‌شود
knowledge:
  taughtHere:
    - glyph-ず
    - glyph-ぜ
    - hd2-row
    - hira-ji
    - hira-za
    - hira-ze
    - hira-zo
    - hira-zu
  cumulativeBeforeCount: 170
  cumulativeCount: 160
---

# ایستگاه ۴ — هیراگانا — ردیف ざ

- نوع: `kana` · هسته: بله · زمان: ~۱۲′
- هدف: پنج کانای ざ じ ず ぜ ぞ را می‌شناسی؛ じ «جی» خوانده می‌شود
- پیش‌نیازها (محافظت‌شده): `stn-kxp-03-hira-ga`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ず` · `glyph-ぜ` · `hd2-row` · `hira-ji` · `hira-za` · `hira-ze` · `hira-zo` · `hira-zu`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-04-hira-za-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-04-hira-za-prereq
kind: rule-prereq
id: blk-stn-kxp-04-hira-za-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: さ
    readingFa: سا
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ざ
    readingFa: زا
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-04-hira-za-card-hira-za` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-za
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-za
kanaId: hira-za
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-04-hira-za-card-hira-ji` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-ji
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-ji
kanaId: hira-ji
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-04-hira-za-card-hira-zu` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-zu
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-zu
kanaId: hira-zu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-04-hira-za-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-quiz-1
kind: exercise
id: blk-stn-kxp-04-hira-za-quiz-1
exerciseIds:
  - ex-kxp-hd2-rec-1
```

### سؤال `ex-kxp-hd2-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd2-rec-1
op: keep
id: ex-kxp-hd2-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-za
assessesConcepts:
  - hira-za
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ざ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زا»
  - id: b
    label: «سا»
  - id: c
    label: «جی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ さ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ じ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ざ است — さ با دو خطِ راست‌بالا. خوانشش «زا» است.
  f2HintFa: 'فقط ゛ فرق دارد: さ «سا» (گلو بی‌لرزش) — ざ «زا» (گلو لرزان).'
  f3ExplainFa: ざ = «زا» — همان さ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-za
```
- هدف: `hira-za`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: さ «سا» (گلو بی‌لرزش) — ざ «زا» (گلو لرزان).

## بلوک 6 · `blk-stn-kxp-04-hira-za-card-hira-ze` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-ze
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-ze
kanaId: hira-ze
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-04-hira-za-card-hira-zo` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-zo
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-zo
kanaId: hira-zo
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-04-hira-za-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-quiz-2
kind: exercise
id: blk-stn-kxp-04-hira-za-quiz-2
exerciseIds:
  - ex-kxp-hd2-rec-2
```

### سؤال `ex-kxp-hd2-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd2-rec-2
op: keep
id: ex-kxp-hd2-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ze
assessesConcepts:
  - hira-ze
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぜ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زه»
  - id: b
    label: «سِ»
  - id: c
    label: «زو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ せ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ず است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ぜ است — せ با دو خطِ راست‌بالا. خوانشش «زه» است.
  f2HintFa: 'فقط ゛ فرق دارد: せ «سِ» — ぜ «زه».'
  f3ExplainFa: ぜ = «زه» — همان せ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-ze
```
- هدف: `hira-ze`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: せ «سِ» — ぜ «زه».

## بلوک 9 · `blk-stn-kxp-04-hira-za-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-rcl
kind: exercise
id: blk-stn-kxp-04-hira-za-rcl
exerciseIds:
  - ex-kxp-hd2-rcl-1
  - ex-kxp-hd2-rcl-2
```

### سؤال `ex-kxp-hd2-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd2-rcl-1
op: keep
id: ex-kxp-hd2-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-ji
assessesConcepts:
  - hira-ji
lineRef: null
difficulty: 2
promptFa: کانای «جی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じ
  - id: b
    label: し
  - id: c
    label: ざ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این し است — بی‌نشانه. نشانهٔ درست را ببین.
  c: این ざ است — کانای دیگری از همین بسته با خوانشِ «زا».
production: null
feedback:
  f1Fa: کانای «جی» این نیست — し با دو خطِ راست‌بالا.
  f2HintFa: し «شی» بدون علامت — じ «جی» با دو خطِ بالای راست.
  f3ExplainFa: «جی» = じ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-ji
```
- هدف: `hira-ji`
- صوت: —
- Hint (F2): し «شی» بدون علامت — じ «جی» با دو خطِ بالای راست.

### سؤال `ex-kxp-hd2-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd2-rcl-2
op: keep
id: ex-kxp-hd2-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-zu
assessesConcepts:
  - hira-zu
lineRef: null
difficulty: 2
promptFa: کانای «زو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ず
  - id: b
    label: す
  - id: c
    label: ざ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این す است — بی‌نشانه. نشانهٔ درست را ببین.
  c: این ざ است — کانای دیگری از همین بسته با خوانشِ «زا».
production: null
feedback:
  f1Fa: کانای «زو» این نیست — す با دو خطِ راست‌بالا.
  f2HintFa: す «سو» — ず «زو»؛ فقط دو خطِ کوچک بالای راست.
  f3ExplainFa: «زو» = ず.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-zu
```
- هدف: `hira-zu`
- صوت: —
- Hint (F2): す «سو» — ず «زو»؛ فقط دو خطِ کوچک بالای راست.

## بلوک 10 · `blk-stn-kxp-04-hira-za-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-04-hira-za-apply
kind: example-set
id: blk-stn-kxp-04-hira-za-apply
examples:
  - id: ex-stn-kana-hd2-apply-0
    role: reading
    ja: ざっし
    reading: زَشّی
    fa: مجله
    whyFa: ざ آغاز می‌کند؛ っ ضربه را قطع می‌کند و し را می‌رساند.
  - id: ex-stn-kana-hd2-apply-1
    role: reading
    ja: かぜ
    reading: کازه
    fa: باد
    whyFa: 'خوانشِ واک‌دار در پایان واژه: か+ぜ — سه ضربه.'
    pronFa: «ز» در «کازه» همان لرزش گلوست که در «زا» تکیه داشتی؛ دو خطِ ゛ را در پایان واژه گم نکن.
```

## بلوک 11 · `blk-stn-kxp-04-hira-za-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-dec
kind: exercise
id: blk-stn-kxp-04-hira-za-dec
exerciseIds:
  - ex-kxp-hd2-dec-1
```

### سؤال `ex-kxp-hd2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd2-dec-1
op: keep
id: ex-kxp-hd2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hd2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: مجله'
promptJa: ざっし
promptJaReading: زَشّی
audio: null
audioLineRef: null
options:
  - id: a
    label: «زَشّی»
  - id: b
    label: «سش‌شی»
  - id: c
    label: «زاشی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ざ」 واک‌دار است («زا»)، نه «سا».
  c: 「っ」 ضربهٔ قطع‌شده را حذف نکن — «زاشی» دو ضربه است، واژه سه ضربه دارد.
production: null
feedback:
  f1Fa: «زَش‌شی» — واژهٔ مجله — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ざ+っ+し — «زا・(توقف)・شی» سه ضربه.'
  f3ExplainFa: ざっし = «زَش‌شی» (مجله).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-apply
```
- هدف: `hd2-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: ざ+っ+し — «زا・(توقف)・شی» سه ضربه.

## بلوک 12 · `blk-stn-kxp-04-hira-za-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-lis
kind: exercise
id: blk-stn-kxp-04-hira-za-lis
exerciseIds:
  - ex-kxp-hd2-lis-1
```

### سؤال `ex-kxp-hd2-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hd2-lis-1
op: keep
id: ex-kxp-hd2-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hd2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: かぞく
promptJaReading: کازوکُ
audio: null
audioLineRef: null
options:
  - id: a
    label: かぞく
  - id: b
    label: かこく
  - id: c
    label: かぞか
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「かこく» ゛ را جا انداخته — واژهٔ شنیده‌شده かぞく بود.
  c: 「かぞか» ضربه‌های پایانی را عوض کرده — واژهٔ شنیده‌شده かぞく بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd2-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 13 · `blk-stn-kxp-04-hira-za-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-indep
kind: exercise
id: blk-stn-kxp-04-hira-za-indep
exerciseIds:
  - ex-kxp-hd2-dec-2
```

### سؤال `ex-kxp-hd2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-hd2-dec-2
op: keep
id: ex-kxp-hd2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hd2-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: ساکت'
promptJa: しずか
promptJaReading: شیزوکا
audio: null
audioLineRef: null
options:
  - id: a
    label: «شیزوکا»
  - id: b
    label: «شیسوکا»
  - id: c
    label: «شیزوها»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ず」 واک‌دار است («زو»)، نه «سو» — ゛ را ببین.
  c: پایان واژه «か» است، نه «ها» — «شیزوکا» سه ضربه.
production: null
feedback:
  f1Fa: «شیزوکا» — واژهٔ ساکت.
  f2HintFa: 'مورا به مورا: し・ず・か — سه ضربه؛ ゛ روی ず را ببین.'
  f3ExplainFa: しずか = «شیزوکا» (ساکت).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd2-row`
- صوت: —
- Hint (F2): مورا به مورا: し・ず・か — سه ضربه؛ ゛ روی ず را ببین.

## بلوک 14 · `blk-stn-kxp-04-hira-za-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-routed-1
kind: exercise
id: blk-stn-kxp-04-hira-za-routed-1
exerciseIds:
  - ex-kana-h5-asm-2
  - ex-kana-h5-clo-1
  - ex-kana-h5-dec-2
  - ex-kana-h5-ind-1
  - ex-kana-m1-word-mizu
```

### سؤال `ex-kana-h5-asm-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-asm-2
op: keep
id: ex-kana-h5-asm-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: صندلی (جای نشستن)'
promptJa: ざせき
promptJaReading: زاسِکی
audio: null
audioLineRef: null
options:
  - id: a
    label: «سازِکی»
  - id: b
    label: «زاسِکی»
  - id: c
    label: «زاسِکیی»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 'ترتیب صامت‌ها را ببین: اول «ز» بعد «س».'
  c: واکهٔ پایانی کوتاه است.
production: null
feedback:
  f1Fa: اولین صامت واک‌دار است.
  f2HintFa: زا-سِ-کی.
  f3ExplainFa: 「ざせき」 = «زاسِکی» (صندلی) — ざ = さ+゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): زا-سِ-کی.

### سؤال `ex-kana-h5-clo-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-kana-h5-clo-1
op: keep
id: ex-kana-h5-clo-1
type: cloze
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'واژهٔ «خانواده» را کامل کن: کدام کانا جای خالی است؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さ
  - id: b
    label: ぞ
  - id: c
    label: そ
correctOptionId: b
clozeTokens:
  - か
  - null
  - く
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این ردیف さ است — ردیف اشتباه.
  c: 「そ」 بی‌واک است؛ اینجا واک‌دار لازم است.
production: null
feedback:
  f1Fa: 'معنا «خانواده» است: کازوکو.'
  f2HintFa: واک‌دارِ «سُ» چه هست؟
  f3ExplainFa: 「かぞく」 = ک+ぞ+ک — 「ぞ」 = さ+゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): واک‌دارِ «سُ» چه هست؟

### سؤال `ex-kana-h5-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-dec-2
op: keep
id: ex-kana-h5-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: خانواده'
promptJa: かぞく
promptJaReading: کازوکُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «کازوکُ»
  - id: b
    label: «کازوکا»
  - id: c
    label: «گازوکو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「く」 = «کُ»، نه «کا».
  c: اولین کانا 「か」 بی‌علامت است — «کا»، نه «گا».
production: null
feedback:
  f1Fa: 「ぞ」 = «زُ» — ゛ را ببین.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «かぞく» = «کازوکو» (خانواده).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

### سؤال `ex-kana-h5-ind-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-ind-1
op: keep
id: ex-kana-h5-ind-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: باد'
promptJa: かぜ
promptJaReading: کازه
audio: null
audioLineRef: null
options:
  - id: a
    label: «کازه»
  - id: b
    label: «کاسه»
  - id: c
    label: «گازه»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぜ」 = せ+゛ است نه «س» ساده.
  c: 「か» بی‌واک ماند؛ فقط «ز» واک‌دار است.
production: null
feedback:
  f1Fa: کدام صامت واک‌دار شد؟ فقط دومی.
  f2HintFa: کا-زِ.
  f3ExplainFa: 「かぜ」 = «کازه» (باد) — か بدون ゛، ぜ با ゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کا-زِ.

### سؤال `ex-kana-m1-word-mizu` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-m1-word-mizu
op: keep
id: ex-kana-m1-word-mizu
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - hira-mi
  - hira-su
lineRef: null
difficulty: 2
promptFa: این واژهٔ واقعی چه معنایی دارد؟
promptJa: みず
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دفترچه جیبی
  - id: b
    label: آب
  - id: c
    label: بالا / رو
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: گزینهٔ دفترچه با «ت» شروع می‌شود، نه «م».
  c: بالا / رو = うえ — با う شروع می‌شود.
production: null
feedback:
  f1Fa: み+ず — «میزو».
  f2HintFa: همان چیزی که در چای می‌ریزی؛ واژهٔ میزبانِ کانای み.
  f3ExplainFa: みず = آب.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `hira-mi` · `hira-su`
- صوت: —
- Hint (F2): همان چیزی که در چای می‌ریزی؛ واژهٔ میزبانِ کانای み.

## بلوک 15 · `blk-stn-kxp-04-hira-za-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-routed-2
kind: exercise
id: blk-stn-kxp-04-hira-za-routed-2
exerciseIds:
  - ex-kana-m1-word-neko
  - ex-kana-p1-rec-se
  - ex-kana-p3-dec-mizu
  - ex-kana-p4-msg-neko
```

### سؤال `ex-kana-m1-word-neko` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-kana-m1-word-neko
op: keep
id: ex-kana-m1-word-neko
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - hira-ne
  - hira-ko
lineRef: null
difficulty: 1
promptFa: این واژهٔ واقعی چه معنایی دارد؟
promptJa: ねこ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: سگ
  - id: b
    label: آب
  - id: c
    label: گربه
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: سگ = いぬ — با い شروع می‌شود.
  b: آب = みず — با み شروع می‌شود.
production: null
feedback:
  f1Fa: 'ね+こ را بلند بخوان: «نِکو».'
  f2HintFa: حیوان خانگی معروف ژاپنی‌ها که در くに هم دیده می‌شود.
  f3ExplainFa: ねこ = گربه — واژهٔ میزبانِ کانای ね.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `hira-ne` · `hira-ko`
- صوت: —
- Hint (F2): حیوان خانگی معروف ژاپنی‌ها که در くに هم دیده می‌شود.

### سؤال `ex-kana-p1-rec-se` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲ · practice
```yaml ex:ex-kana-p1-rec-se
op: keep
id: ex-kana-p1-rec-se
type: kana-recognition
targetSkill: vocab
targetConcept: hira-se
assessesConcepts:
  - hira-se
lineRef: null
difficulty: 2
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: せ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سه»
  - id: b
    label: «سا»
  - id: c
    label: «زه»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «سا» صدای さ است — خواهرِ せ در سرِ ردیف.
  c: «زه» صدای せ + ゛ (ぜ) است — این کانا نشان ندارد.
production: null
feedback:
  f1Fa: این «せ» است — پرده‌ای که باد بلند کرده؛ عضو ردیف سا.
  f2HintFa: 'شکل را با یادسپارش بسنج: پرده‌ای که باد بلند کرده — گزینهٔ درست همین شکل است.'
  f3ExplainFa: کانای せ با خوانش «سه» خوانده می‌شود — سه خطِ تقریباً موازی.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-za
```
- هدف: `hira-se`
- صوت: —
- Hint (F2): شکل را با یادسپارش بسنج: پرده‌ای که باد بلند کرده — گزینهٔ درست همین شکل است.

### سؤال `ex-kana-p3-dec-mizu` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p3-dec-mizu
op: keep
id: ex-kana-p3-dec-mizu
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-mi
  - hira-su
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: آب'
promptJa: みず
promptJaReading: میزو
audio: null
audioLineRef: null
options:
  - id: a
    label: «میزو»
  - id: b
    label: «مِزو»
  - id: c
    label: «میزوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「み» «می» است، نه «مِ» — مصوت «ای».
  c: کشش ندارد — ず یکی است.
production: null
feedback:
  f1Fa: 'کانا به کانا: み+ず.'
  f2HintFa: با «می» شروع کن — گزینهٔ «مِزو» را حذف کن؛ مصوتِ み «ای» است.
  f3ExplainFa: みず = «میزو» (آب) — دو ضربهٔ ساده.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-za
```
- هدف: `kana-orientation` + `hira-mi` · `hira-su`
- صوت: —
- Hint (F2): با «می» شروع کن — گزینهٔ «مِزو» را حذف کن؛ مصوتِ み «ای» است.

### سؤال `ex-kana-p4-msg-neko` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-p4-msg-neko
op: keep
id: ex-kana-p4-msg-neko
type: meaning-select
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-ne
  - hira-ko
lineRef: null
difficulty: 2
promptFa: این واژه چه معنایی دارد؟
promptJa: ねこ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: گربه
  - id: b
    label: سگ
  - id: c
    label: آب
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سگ = いぬ — با い شروع می‌شود.
  c: آب = みず — با み شروع می‌شود.
production: null
feedback:
  f1Fa: 'کانا به کانا بخوان: ね+こ.'
  f2HintFa: با «نِ» شروع می‌شود — گزینهٔ «آب» را حذف کن؛ آن با «مِ» شروع می‌شود.
  f3ExplainFa: ねこ = گربه — واژهٔ میزبانِ کانای ね.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-za
```
- هدف: `kana-orientation` + `hira-ne` · `hira-ko`
- صوت: —
- Hint (F2): با «نِ» شروع می‌شود — گزینهٔ «آب» را حذف کن؛ آن با «مِ» شروع می‌شود.

## بلوک 16 · `blk-stn-kxp-04-hira-za-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-04-hira-za-wrapup
kind: wrap-up
id: blk-stn-kxp-04-hira-za-wrapup
titleFa: جمع‌بندی — ردیف ざ — داکوتنِ さ行
itemsFa:
  - س→ز و ش→ج — جفت‌های آشنای فارسی با علامت ゛.
  - هر پنج کارتِ ردیف ざ را همان‌جا با خواندنِ ساده و بعد فراخوانیِ کوتاه تثبیت کردی.
  - 'سه واژهٔ واقعی خواندی — ざっし (مجله)، かぜ (باد) و تازه: しずか (ساکت).'
```
