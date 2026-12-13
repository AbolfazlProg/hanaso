---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-10-yoon-tn
  type: kana
  order: 10
  core: true
  prerequisites:
    - stn-kxp-09-yoon-ks
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hy2-row
  estMinutes: 11
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-cha
    - kn-rec-hira-chu
    - kn-rec-hira-cho
    - kn-rec-hira-nya
    - kn-rec-hira-nyu
    - kn-rec-hira-nyo
titleFa: یُوئون ۲ — ちゃ و にゃ
objectiveFa: بسته‌های ちゃ/ちゅ/ちょ و にゃ/にゅ/にょ را می‌خوانی
knowledge:
  taughtHere:
    - hira-cha
    - hira-cho
    - hira-chu
    - hira-nya
    - hira-nyo
    - hira-nyu
    - hy2-row
  cumulativeBeforeCount: 225
  cumulativeCount: 159
---

# ایستگاه ۱۰ — یُوئون ۲ — ちゃ و にゃ

- نوع: `kana` · هسته: بله · زمان: ~۱۱′
- هدف: بسته‌های ちゃ/ちゅ/ちょ و にゃ/にゅ/にょ را می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-09-yoon-ks`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `hira-cha` · `hira-cho` · `hira-chu` · `hira-nya` · `hira-nyo` · `hira-nyu` · `hy2-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-10-yoon-tn-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-10-yoon-tn-prereq
kind: rule-prereq
id: blk-stn-kxp-10-yoon-tn-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: ちや
    readingFa: چی + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: ちゃ
    readingFa: چا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-10-yoon-tn-card-hira-cha` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-cha
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-cha
kanaId: hira-cha
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-10-yoon-tn-card-hira-chu` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-chu
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-chu
kanaId: hira-chu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-10-yoon-tn-card-hira-cho` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-cho
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-cho
kanaId: hira-cho
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-10-yoon-tn-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-10-yoon-tn-quiz-1
kind: exercise
id: blk-stn-kxp-10-yoon-tn-quiz-1
exerciseIds:
  - ex-kxp-hy2-rec-1
```

### سؤال `ex-kxp-hy2-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy2-rec-1
op: keep
id: ex-kxp-hy2-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-cha
assessesConcepts:
  - hira-cha
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ちゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «چا»
  - id: b
    label: «چییا»
  - id: c
    label: «چو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — ちや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ ちゅ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ちゃ است — ち با ゃ کوچکِ چسبیده. خوانشش «چا» است.
  f2HintFa: ちゃ فشرده — ちや «چی‌یا» جدا.
  f3ExplainFa: ちゃ = «چا» — ち + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-10-yoon-tn-card-hira-cha
```
- هدف: `hira-cha`
- صوت: —
- Hint (F2): ちゃ فشرده — ちや «چی‌یا» جدا.

## بلوک 6 · `blk-stn-kxp-10-yoon-tn-card-hira-nya` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-nya
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-nya
kanaId: hira-nya
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-10-yoon-tn-card-hira-nyu` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-nyu
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-nyu
kanaId: hira-nyu
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-10-yoon-tn-card-hira-nyo` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-nyo
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-nyo
kanaId: hira-nyo
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-10-yoon-tn-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-10-yoon-tn-quiz-2
kind: exercise
id: blk-stn-kxp-10-yoon-tn-quiz-2
exerciseIds:
  - ex-kxp-hy2-rcl-1
  - ex-kxp-hy2-rcl-2
```

### سؤال `ex-kxp-hy2-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hy2-rcl-1
op: keep
id: ex-kxp-hy2-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-chu
assessesConcepts:
  - hira-chu
lineRef: null
difficulty: 1
promptFa: کانای «چو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ちゅ
  - id: b
    label: ちゆ
  - id: c
    label: ちゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ちゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ちゃ است — کانای دیگری از همین بسته با خوانشِ «چا».
production: null
feedback:
  f1Fa: کانای «چو» این نیست — ち با ゅ کوچکِ چسبیده.
  f2HintFa: ちゅ فشرده — ちゆ «چی‌یو» جدا.
  f3ExplainFa: «چو» = ちゅ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-10-yoon-tn-card-hira-chu
```
- هدف: `hira-chu`
- صوت: —
- Hint (F2): ちゅ فشرده — ちゆ «چی‌یو» جدا.

### سؤال `ex-kxp-hy2-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hy2-rcl-2
op: keep
id: ex-kxp-hy2-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-cho
assessesConcepts:
  - hira-cho
lineRef: null
difficulty: 2
promptFa: کانای «چُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ちょ
  - id: b
    label: ちよ
  - id: c
    label: ちゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ちよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ちゃ است — کانای دیگری از همین بسته با خوانشِ «چا».
production: null
feedback:
  f1Fa: کانای «چُ» این نیست — ち با ょ کوچکِ چسبیده.
  f2HintFa: ちょ فشرده — ちよ «چی‌یُ» جدا.
  f3ExplainFa: «چُ» = ちょ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-10-yoon-tn-card-hira-cho
```
- هدف: `hira-cho`
- صوت: —
- Hint (F2): ちょ فشرده — ちよ «چی‌یُ» جدا.

## بلوک 10 · `blk-stn-kxp-10-yoon-tn-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-10-yoon-tn-apply
kind: example-set
id: blk-stn-kxp-10-yoon-tn-apply
examples:
  - id: ex-stn-kana-hy2-apply-0
    role: reading
    ja: ちょっと
    reading: چُت‌تُ
    fa: کمی
    whyFa: 'ちょ فشرده + سوکوئون: صدای «ت» دوچندان می‌شود.'
```

## بلوک 11 · `blk-stn-kxp-10-yoon-tn-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-10-yoon-tn-dec
kind: exercise
id: blk-stn-kxp-10-yoon-tn-dec
exerciseIds:
  - ex-kxp-hy2-dec-1
  - ex-kxp-hy2-dec-2
```

### سؤال `ex-kxp-hy2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy2-dec-1
op: keep
id: ex-kxp-hy2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hy2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: دفترچه'
promptJa: てちょう
promptJaReading: تِچُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «تِچُو»
  - id: b
    label: «تِ‌چی‌یُو»
  - id: c
    label: «تِ‌چوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ょ کوچک فشرده است — «چُ»، نه «چی‌یُ».
  c: ゃ نه ゅ — «چُو»، نه «چوو».
production: null
feedback:
  f1Fa: «تِ‌چُو» — واژه‌ی دفترچه.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: てちょう = «تِ‌چُو» (دفترچه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hy2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy2-dec-2
op: keep
id: ex-kxp-hy2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hy2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کمی'
promptJa: ちょっと
promptJaReading: چُت‌تُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «چُت‌تُ»
  - id: b
    label: «چُتُ»
  - id: c
    label: «چوت‌تُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سوکوئون っ ضربهٔ «چُ» را دوبرابر می‌کند — «چُت‌تُ».
  c: واکهٔ پایانی کشیده نمی‌شود — همان یک «تُ» است.
production: null
feedback:
  f1Fa: «چُت‌تُ» — واژه‌ی کمی.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ちょっと = «چُت‌تُ» (کمی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 12 · `blk-stn-kxp-10-yoon-tn-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-10-yoon-tn-lis
kind: exercise
id: blk-stn-kxp-10-yoon-tn-lis
exerciseIds:
  - ex-kxp-hy2-lis-1
```

### سؤال `ex-kxp-hy2-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hy2-lis-1
op: keep
id: ex-kxp-hy2-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hy2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: てちょう
promptJaReading: تِچُو
audio: null
audioLineRef: null
options:
  - id: a
    label: てちょう
  - id: b
    label: てちよ
  - id: c
    label: てちゅう
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «てちよ» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده てちょう است.
  c: «てちゅう» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده てちょう است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy2-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 13 · `blk-stn-kxp-10-yoon-tn-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-10-yoon-tn-wrapup
kind: wrap-up
id: blk-stn-kxp-10-yoon-tn-wrapup
titleFa: جمع‌بندی — یُوئون ۲ — ちゃ行 و にゃ行
itemsFa:
  - چا و نیا فشرده — اندازهٔ ゃ معنا می‌سازد.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - 'واژه‌ی ちょっと را خواندی — ちょ فشرده + سوکوئون: صدای «ت» دوچندان می‌شود.'
```
