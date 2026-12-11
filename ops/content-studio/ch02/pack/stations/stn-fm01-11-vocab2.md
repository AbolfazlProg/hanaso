---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-11-vocab2
  type: vocab
  order: 11
  core: true
  prerequisites:
    - stn-fm01-10-reconnect
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: identity-vocab-core
  teachesConcepts: null
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-kankokujin
    - s-fm01-kankokujin
    - w-fm01-kara
    - s-fm01-kara
    - w-fm01-kimashita
    - s-fm01-kimashita
titleFa: واژه‌های بخش دوم
objectiveFa: 'سه واژهٔ تازهٔ بخش دوم را یاد بگیری: اهل کرهٔ جنوبی، از، آمده‌ام/آمد.'
knowledge:
  taughtHere:
    - voc-kankokujin
    - voc-kara
    - voc-kimashita
  cumulativeBeforeCount: 311
  cumulativeCount: 291
---

# ایستگاه ۱۱ — واژه‌های بخش دوم

- نوع: `vocab` · هسته: بله · زمان: ~۴′
- هدف: سه واژهٔ تازهٔ بخش دوم را یاد بگیری: اهل کرهٔ جنوبی، از، آمده‌ام/آمد.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-10-reconnect`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `voc-kankokujin` · `voc-kara` · `voc-kimashita`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-v2-reading` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-v2-reading
kind: example-set
id: blk-v2-reading
examples:
  - id: v2-read-1
    role: reading
    ja: かんこくじん
    reading: kankokujin
    fa: اهل کرهٔ جنوبی
    whyFa: این واژه را در خط ۱۰ شنیدی. حالا شکل نوشتهٔ آن را هم می‌بینی.
    lineRef: s-first-meeting-01-l10
  - id: v2-read-2
    role: reading
    ja: かんこくから きました。
    reading: kankoku kara kimashita.
    fa: از کرهٔ جنوبی آمده‌ام.
    whyFa: این جمله را کیم در خط ۱۲ می‌گوید. دو واژهٔ تازهٔ این ایستگاه داخل آن هست.
    lineRef: s-first-meeting-01-l12
```

## بلوک 2 · `blk-v2-recycle` — exercise (تمرین)
```yaml blk:blk-v2-recycle
kind: exercise
id: blk-v2-recycle
exerciseIds:
  - ex-fm01-v2-dec-1
  - ex-fm01-v2-dec-2
```

### سؤال `ex-fm01-v2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-v2-dec-1
op: keep
id: ex-fm01-v2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts:
  - voc-chuugokujin
lineRef: null
difficulty: 1
promptFa: برای مرور، واژه را بخوان و خوانش درستش را انتخاب کن.
promptJa: ちゅうごくじん
promptJaReading: chuugokujin
audio: null
audioLineRef: null
options:
  - id: a
    label: chuugokujin
  - id: b
    label: chugokujin
  - id: c
    label: chuugokjin
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: صدای کشیدهٔ «う» حذف شده است.
  c: در بخش «ごく» یک «u» جا افتاده است.
feedback:
  f1Fa: به کشیدگی اول واژه دقت کن.
  f2HintFa: 'تکه‌ها: ちゅう + ごく + じん.'
  f3ExplainFa: خوانش درست «chuugokujin» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin`
- صوت: —
- Hint (F2): تکه‌ها: ちゅう + ごく + じん.

### سؤال `ex-fm01-v2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-v2-dec-2
op: keep
id: ex-fm01-v2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: voc-nihonjin
assessesConcepts:
  - voc-nihonjin
lineRef: null
difficulty: 1
promptFa: برای مرور، واژه را بخوان و خوانش درستش را انتخاب کن.
promptJa: にほんじん
promptJaReading: nihonjin
audio: null
audioLineRef: null
options:
  - id: a
    label: nihonjen
  - id: b
    label: ninhonjin
  - id: c
    label: nihonjin
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: یک «n» اضافه در وسط واژه آمده است.
  a: حرف «i» میان «n» و «j» جا افتاده است — «にほんじん» با i نوشته می‌شود.
feedback:
  f1Fa: این واژه را مورا‌به‌مورا بخوان.
  f2HintFa: 'تکه‌ها: に + ほ + ん + じ + ん.'
  f3ExplainFa: خوانش درست «nihonjin» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-nihonjin`
- صوت: —
- Hint (F2): تکه‌ها: に + ほ + ん + じ + ん.

## بلوک 3 · `blk-v2-card-kankokujin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-kankokujin
kind: vocab-card
id: blk-v2-card-kankokujin
wordId: voc-kankokujin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-v2-card-kara` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-kara
kind: vocab-card
id: blk-v2-card-kara
wordId: voc-kara
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 5 · `blk-v2-card-kimashita` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-kimashita
kind: vocab-card
id: blk-v2-card-kimashita
wordId: voc-kimashita
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 6 · `blk-v2-drill` — exercise (تمرین)
```yaml blk:blk-v2-drill
kind: exercise
id: blk-v2-drill
exerciseIds:
  - ex-fm01-v2-aud-2
  - ex-fm01-v2-aud-1
  - ex-fm01-v2-txt-1
```

### سؤال `ex-fm01-v2-aud-2` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v2-aud-2
op: keep
id: ex-fm01-v2-aud-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kara
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: این جمله را بشنو. «から» در این جمله چه نقشی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: sentence
  text: かんこくから きました。
audioLineRef: null
options:
  - id: a
    label: مبدأ/خاستگاه را نشان می‌دهد («از …»)
  - id: b
    label: مقصد را نشان می‌دهد («به …»)
  - id: c
    label: مکانِ بودن را نشان می‌دهد («در …»)
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «به» معنی から نیست؛ اینجا داریم مبدأ را می‌گوییم.
  c: から برای مکانِ بودن «در» استفاده نمی‌شود.
feedback:
  f1Fa: «から» بعد از نام مکان می‌آید و مبدأ یا خاستگاه را نشان می‌دهد.
  f2HintFa: جمله یعنی «از کرهٔ جنوبی آمده‌ام».
  f3ExplainFa: در «かんこくから きました»، واژهٔ «から» یعنی «از» و پس از نام مکان قرار می‌گیرد.
assessmentRole: practice
referenceBlockId: blk-v2-card-kara
```
- هدف: `voc-kara`
- صوت: صوت جمله: かんこくから きました。
- Hint (F2): جمله یعنی «از کرهٔ جنوبی آمده‌ام».

### سؤال `ex-fm01-v2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-v2-aud-1
op: keep
id: ex-fm01-v2-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: این واژه را بشنو. کدام ملیت است؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: اهل چین
  - id: b
    label: اهل کرهٔ جنوبی
  - id: c
    label: اهل ژاپن
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «اهل چین» می‌شود ちゅうごくじん.
  c: «اهل ژاپن» می‌شود にほんじん.
feedback:
  f1Fa: به بخش آغازین واژه گوش بده.
  f2HintFa: واژه با «かんこく» آغاز می‌شود.
  f3ExplainFa: «かんこくじん» یعنی «اهل کرهٔ جنوبی».
assessmentRole: practice
referenceBlockId: blk-v2-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): واژه با «かんこく» آغاز می‌شود.

### سؤال `ex-fm01-v2-txt-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-fm01-v2-txt-1
op: keep
id: ex-fm01-v2-txt-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: معنی «きました» چیست؟
promptJa: きました
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: می‌آید (الان/معمولاً)
  - id: b
    label: خواهد آمد
  - id: c
    label: آمد / آمده‌ام
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این معنی حال/عادت نیست؛ شکل جمله دربارهٔ آمدنِ انجام‌شده است.
  b: این معنی آینده نیست.
feedback:
  f1Fa: این واژه شکل گذشتهٔ مودبانهٔ «آمدن» است.
  f2HintFa: در جملهٔ کیم یعنی «از کرهٔ جنوبی آمده‌ام».
  f3ExplainFa: «きました» یعنی «آمد / آمده‌ام».
assessmentRole: practice
referenceBlockId: blk-v2-card-kimashita
```
- هدف: `voc-kimashita`
- صوت: —
- Hint (F2): در جملهٔ کیم یعنی «از کرهٔ جنوبی آمده‌ام».

## بلوک 7 · `blk-v2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v2-wrap
kind: wrap-up
id: blk-v2-wrap
titleFa: جمع‌بندی واژه‌های بخش دوم
itemsFa:
  - 'در این ایستگاه سه واژهٔ تازه یاد گرفتی: かんこくじん (اهل کرهٔ جنوبی)، から (از) و きました (آمده‌ام/آمد).'
  - حالا می‌توانی با این واژه‌ها دربارهٔ ملیت و خاستگاه جمله بسازی.
```
