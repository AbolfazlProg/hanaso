---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-12-yoon-r
  type: kana
  order: 12
  core: true
  prerequisites:
    - stn-kxp-11-yoon-hm
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hy4-row
  estMinutes: 8
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-rya
    - kn-rec-hira-ryu
    - kn-rec-hira-ryo
titleFa: یُوئون ۴ — りゃ
objectiveFa: بسته‌های りゃ/りゅ/りょ را می‌خوانی — آخرین بستهٔ هیراگانا
knowledge:
  taughtHere:
    - hira-rya
    - hira-ryo
    - hira-ryu
    - hy4-row
  cumulativeBeforeCount: 239
  cumulativeCount: 156
---

# ایستگاه ۱۲ — یُوئون ۴ — りゃ

- نوع: `kana` · هسته: بله · زمان: ~۸′
- هدف: بسته‌های りゃ/りゅ/りょ را می‌خوانی — آخرین بستهٔ هیراگانا
- پیش‌نیازها (محافظت‌شده): `stn-kxp-11-yoon-hm`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `hira-rya` · `hira-ryo` · `hira-ryu` · `hy4-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-12-yoon-r-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-12-yoon-r-prereq
kind: rule-prereq
id: blk-stn-kxp-12-yoon-r-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: りや
    readingFa: ری + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: りゃ
    readingFa: ریا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-12-yoon-r-card-hira-rya` — kana-card
```yaml blk:blk-stn-kxp-12-yoon-r-card-hira-rya
kind: kana-card
id: blk-stn-kxp-12-yoon-r-card-hira-rya
kanaId: hira-rya
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-12-yoon-r-card-hira-ryu` — kana-card
```yaml blk:blk-stn-kxp-12-yoon-r-card-hira-ryu
kind: kana-card
id: blk-stn-kxp-12-yoon-r-card-hira-ryu
kanaId: hira-ryu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-12-yoon-r-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-12-yoon-r-quiz-1
kind: exercise
id: blk-stn-kxp-12-yoon-r-quiz-1
exerciseIds:
  - ex-kxp-hy4-rec-1
```

### سؤال `ex-kxp-hy4-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy4-rec-1
op: keep
id: ex-kxp-hy4-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-rya
assessesConcepts:
  - hira-rya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: りゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریا»
  - id: b
    label: «رییا»
  - id: c
    label: «ریو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — りや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ りゅ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این りゃ است — り با ゃ کوچکِ چسبیده. خوانشش «ریا» است.
  f2HintFa: りゃ فشرده — りや «ری‌یا» جدا.
  f3ExplainFa: りゃ = «ریا» — り + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-12-yoon-r-card-hira-rya
```
- هدف: `hira-rya`
- صوت: —
- Hint (F2): りゃ فشرده — りや «ری‌یا» جدا.

## بلوک 5 · `blk-stn-kxp-12-yoon-r-card-hira-ryo` — kana-card
```yaml blk:blk-stn-kxp-12-yoon-r-card-hira-ryo
kind: kana-card
id: blk-stn-kxp-12-yoon-r-card-hira-ryo
kanaId: hira-ryo
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-12-yoon-r-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-12-yoon-r-quiz-2
kind: exercise
id: blk-stn-kxp-12-yoon-r-quiz-2
exerciseIds:
  - ex-kxp-hy4-rcl-1
  - ex-kxp-hy4-rcl-2
```

### سؤال `ex-kxp-hy4-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hy4-rcl-1
op: keep
id: ex-kxp-hy4-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-ryu
assessesConcepts:
  - hira-ryu
lineRef: null
difficulty: 1
promptFa: کانای «ریو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: りゅ
  - id: b
    label: りゆ
  - id: c
    label: りゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این りゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این りゃ است — کانای دیگری از همین بسته با خوانشِ «ریا».
production: null
feedback:
  f1Fa: کانای «ریو» این نیست — り با ゅ کوچکِ چسبیده.
  f2HintFa: りゅ فشرده — りゆ «ری‌یو» جدا.
  f3ExplainFa: «ریو» = りゅ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-12-yoon-r-card-hira-ryu
```
- هدف: `hira-ryu`
- صوت: —
- Hint (F2): りゅ فشرده — りゆ «ری‌یو» جدا.

### سؤال `ex-kxp-hy4-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hy4-rcl-2
op: keep
id: ex-kxp-hy4-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-ryo
assessesConcepts:
  - hira-ryo
lineRef: null
difficulty: 2
promptFa: کانای «ریُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: りょ
  - id: b
    label: りよ
  - id: c
    label: りゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این りよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این りゃ است — کانای دیگری از همین بسته با خوانشِ «ریا».
production: null
feedback:
  f1Fa: کانای «ریُ» این نیست — り با ょ کوچکِ چسبیده.
  f2HintFa: りょ فشرده — りよ «ری‌یُ» جدا.
  f3ExplainFa: «ریُ» = りょ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-12-yoon-r-card-hira-ryo
```
- هدف: `hira-ryo`
- صوت: —
- Hint (F2): りょ فشرده — りよ «ری‌یُ» جدا.

## بلوک 7 · `blk-stn-kxp-12-yoon-r-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-12-yoon-r-apply
kind: example-set
id: blk-stn-kxp-12-yoon-r-apply
examples:
  - id: ex-stn-kana-hy4-apply-0
    role: reading
    ja: りょかん
    reading: ریُوکان
    fa: هتل سنتی
    whyFa: りょ فشرده — یک مورا.
```

## بلوک 8 · `blk-stn-kxp-12-yoon-r-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-12-yoon-r-dec
kind: exercise
id: blk-stn-kxp-12-yoon-r-dec
exerciseIds:
  - ex-kxp-hy4-dec-1
  - ex-kxp-hy4-dec-2
```

### سؤال `ex-kxp-hy4-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy4-dec-1
op: keep
id: ex-kxp-hy4-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hy4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: اژدها'
promptJa: りゅう
promptJaReading: ریوو
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریوو»
  - id: b
    label: «ری‌یوو»
  - id: c
    label: «ریو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ゅ کوچک فشرده است — «ریو»، نه «ری‌یو».
  c: ゅう کشیده است — «ریوو»، نه «ریو».
production: null
feedback:
  f1Fa: «ریوو» — واژه‌ی اژدها.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: りゅう = «ریوو» (اژدها).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hy4-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy4-dec-2
op: keep
id: ex-kxp-hy4-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hy4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: هتل سنتی'
promptJa: りょかん
promptJaReading: ریُوکان
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریُوکان»
  - id: b
    label: «ری‌یُوکان»
  - id: c
    label: «ریوکان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ょ کوچک فشرده است — «ریُ»، نه «ری‌یُ».
  c: ょ نه ゅ — «ریُ»، نه «ریو».
production: null
feedback:
  f1Fa: «ریُوکان» — واژه‌ی هتل سنتی.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: りょかん = «ریُوکان» (هتل سنتی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 9 · `blk-stn-kxp-12-yoon-r-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-12-yoon-r-wrapup
kind: wrap-up
id: blk-stn-kxp-12-yoon-r-wrapup
titleFa: جمع‌بندی — یُوئون ۴ — りゃ行
itemsFa:
  - ریا، ریو، ریُ — آخرین بستهٔ یُوئون هیراگانا.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی りょかん را خواندی — りょ فشرده — یک مورا.
```
