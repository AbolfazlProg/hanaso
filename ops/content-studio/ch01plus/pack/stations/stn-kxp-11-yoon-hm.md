---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-11-yoon-hm
  type: kana
  order: 11
  core: true
  prerequisites:
    - stn-kxp-10-yoon-tn
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hy3-row
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-hya
    - kn-rec-hira-hyu
    - kn-rec-hira-hyo
    - kn-rec-hira-mya
    - kn-rec-hira-myu
    - kn-rec-hira-myo
titleFa: یُوئون ۳ — ひゃ و みゃ
objectiveFa: بسته‌های ひゃ/ひゅ/ひょ و みゃ/みゅ/みょ را می‌خوانی
knowledge:
  taughtHere:
    - hira-hya
    - hira-hyo
    - hira-hyu
    - hira-mya
    - hira-myo
    - hira-myu
    - hy3-row
  cumulativeBeforeCount: 232
  cumulativeCount: 159
---

# ایستگاه ۱۱ — یُوئون ۳ — ひゃ و みゃ

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: بسته‌های ひゃ/ひゅ/ひょ و みゃ/みゅ/みょ را می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-10-yoon-tn`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `hira-hya` · `hira-hyo` · `hira-hyu` · `hira-mya` · `hira-myo` · `hira-myu` · `hy3-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-11-yoon-hm-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-11-yoon-hm-prereq
kind: rule-prereq
id: blk-stn-kxp-11-yoon-hm-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: ひや
    readingFa: هی + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: ひゃ
    readingFa: هیا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-11-yoon-hm-card-hira-hya` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-hya
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-hya
kanaId: hira-hya
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-11-yoon-hm-card-hira-hyu` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-hyu
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-hyu
kanaId: hira-hyu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-11-yoon-hm-card-hira-hyo` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-hyo
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-hyo
kanaId: hira-hyo
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-11-yoon-hm-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-11-yoon-hm-quiz-1
kind: exercise
id: blk-stn-kxp-11-yoon-hm-quiz-1
exerciseIds:
  - ex-kxp-hy3-rec-1
```

### سؤال `ex-kxp-hy3-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy3-rec-1
op: keep
id: ex-kxp-hy3-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-hya
assessesConcepts:
  - hira-hya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ひゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «هیا»
  - id: b
    label: «هییا»
  - id: c
    label: «هیو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — ひや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ ひゅ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ひゃ است — ひ با ゃ کوچکِ چسبیده. خوانشش «هیا» است.
  f2HintFa: ひゃ فشرده — ひや «هی‌یا» جدا.
  f3ExplainFa: ひゃ = «هیا» — ひ + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-11-yoon-hm-card-hira-hya
```
- هدف: `hira-hya`
- صوت: —
- Hint (F2): ひゃ فشرده — ひや «هی‌یا» جدا.

## بلوک 6 · `blk-stn-kxp-11-yoon-hm-card-hira-mya` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-mya
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-mya
kanaId: hira-mya
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-11-yoon-hm-card-hira-myu` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-myu
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-myu
kanaId: hira-myu
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-11-yoon-hm-card-hira-myo` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-myo
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-myo
kanaId: hira-myo
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-11-yoon-hm-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-11-yoon-hm-quiz-2
kind: exercise
id: blk-stn-kxp-11-yoon-hm-quiz-2
exerciseIds:
  - ex-kxp-hy3-rcl-1
  - ex-kxp-hy3-rcl-2
```

### سؤال `ex-kxp-hy3-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hy3-rcl-1
op: keep
id: ex-kxp-hy3-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-hyu
assessesConcepts:
  - hira-hyu
lineRef: null
difficulty: 1
promptFa: کانای «هیو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ひゅ
  - id: b
    label: ひゆ
  - id: c
    label: ひゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ひゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ひゃ است — کانای دیگری از همین بسته با خوانشِ «هیا».
production: null
feedback:
  f1Fa: کانای «هیو» این نیست — ひ با ゅ کوچکِ چسبیده.
  f2HintFa: ひゅ فشرده — ひゆ «هی‌یو» جدا.
  f3ExplainFa: «هیو» = ひゅ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-11-yoon-hm-card-hira-hyu
```
- هدف: `hira-hyu`
- صوت: —
- Hint (F2): ひゅ فشرده — ひゆ «هی‌یو» جدا.

### سؤال `ex-kxp-hy3-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hy3-rcl-2
op: keep
id: ex-kxp-hy3-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-hyo
assessesConcepts:
  - hira-hyo
lineRef: null
difficulty: 2
promptFa: کانای «هیُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ひょ
  - id: b
    label: ひよ
  - id: c
    label: ひゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ひよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ひゃ است — کانای دیگری از همین بسته با خوانشِ «هیا».
production: null
feedback:
  f1Fa: کانای «هیُ» این نیست — ひ با ょ کوچکِ چسبیده.
  f2HintFa: ひょ فشرده — ひよ «هی‌یُ» جدا.
  f3ExplainFa: «هیُ» = ひょ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-11-yoon-hm-card-hira-hyo
```
- هدف: `hira-hyo`
- صوت: —
- Hint (F2): ひょ فشرده — ひよ «هی‌یُ» جدا.

## بلوک 10 · `blk-stn-kxp-11-yoon-hm-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-11-yoon-hm-apply
kind: example-set
id: blk-stn-kxp-11-yoon-hm-apply
examples:
  - id: ex-stn-kana-hy3-apply-0
    role: reading
    ja: びょういん
    reading: بیُوین
    fa: بیمارستان
    whyFa: ょ کوچک — با よ بزرگ «آرایشگاه» می‌شود!
```

## بلوک 11 · `blk-stn-kxp-11-yoon-hm-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-11-yoon-hm-dec
kind: exercise
id: blk-stn-kxp-11-yoon-hm-dec
exerciseIds:
  - ex-kxp-hy3-dec-1
  - ex-kxp-hy3-dec-2
```

### سؤال `ex-kxp-hy3-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy3-dec-1
op: keep
id: ex-kxp-hy3-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hy3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: صد'
promptJa: ひゃく
promptJaReading: هیاَکو
audio: null
audioLineRef: null
options:
  - id: a
    label: «هیاَکو»
  - id: b
    label: «هی‌یاَکو»
  - id: c
    label: «هیاَکُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ゃ کوچک فشرده است — «هیا»، نه «هی‌یا».
  c: 「く」 = «کو» کوتاه، نه «کُو».
production: null
feedback:
  f1Fa: «هیاَکو» — واژه‌ی صد.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ひゃく = «هیاَکو» (صد).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hy3-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy3-dec-2
op: keep
id: ex-kxp-hy3-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hy3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: بیمارستان'
promptJa: びょういん
promptJaReading: بیُوین
audio: null
audioLineRef: null
options:
  - id: a
    label: «بیُوین»
  - id: b
    label: «بی‌یُوین»
  - id: c
    label: «بیوین»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ょ کوچک فشرده است — «بیُ»؛ با よ بزرگ «آرایشگاه» می‌شود!
  c: ょ کششِ یُو دارد — «بیُوین»، نه «بیوین».
production: null
feedback:
  f1Fa: «بیُوین» — واژه‌ی بیمارستان.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: びょういん = «بیُوین» (بیمارستان).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 12 · `blk-stn-kxp-11-yoon-hm-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-11-yoon-hm-wrapup
kind: wrap-up
id: blk-stn-kxp-11-yoon-hm-wrapup
titleFa: جمع‌بندی — یُوئون ۳ — ひゃ行 و みゃ行
itemsFa:
  - هیا و میا فشرده — جفتِ بیمارستان/آرایشگاه را کامل می‌بینی.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی びょういん را خواندی — ょ کوچک — با よ بزرگ «آرایشگاه» می‌شود!
```
