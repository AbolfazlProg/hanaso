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
objectiveFa: ۳ واژهٔ تازه (کره‌ای، از، آمد) + بازیافت واژه‌های قبل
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
- هدف: ۳ واژهٔ تازه (کره‌ای، از، آمد) + بازیافت واژه‌های قبل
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
    fa: کره‌ای — واژهٔ تازهٔ همین درس
    whyFa: شنیدی‌اش در خط ۱۰ از زبان سورا؛ حالا خودت می‌توانی بخوانی‌اش.
    lineRef: s-first-meeting-01-l10
  - id: v2-read-2
    role: reading
    ja: かんこくから きました。
    reading: kankoku kara kimashita.
    fa: از کره آمده‌ام.
    whyFa: خط ۱۲ کیم — دو واژهٔ تازهٔ همین درس، کنار هم.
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
promptFa: 'بازیافت با خواندن: این واژهٔ واحد قبل؟'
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
  b: uu را نیفکن — دو موراست.
  c: صدای «کو» (ku) ناقص شده — u آن جا افتاده است.
feedback:
  f1Fa: uu و oo کشیده‌اند.
  f2HintFa: ちょ+う+ご+く+じ+ん.
  f3ExplainFa: ちゅうごくじん = chuugokujin = چینی.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin`
- صوت: —
- Hint (F2): ちょ+う+ご+く+じ+ん.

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
promptFa: 'بازیافت با خواندن:'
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
  a: واکهٔ آخر «اِ» نیست.
  b: ん این‌جا خیشومیِ سبک است — にほん (نی‌هون).
feedback:
  f1Fa: 'موراها را کامل بگو: にほんじん (نی‌هون‌جین).'
  f2HintFa: に+ほ+ん+じ+ん.
  f3ExplainFa: にほんじん = nihonjin = ژاپنی.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-nihonjin`
- صوت: —
- Hint (F2): に+ほ+ん+じ+ん.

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
promptFa: به صدا گوش بده — から چه کار می‌کند؟
promptJa: null
promptJaReading: null
audio:
  unit: sentence
  text: かんこくから きました。
audioLineRef: null
options:
  - id: a
    label: «از» — نشانهٔ خاستگاه
  - id: b
    label: «به» — جهت
  - id: c
    label: «در» — مکان
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «به» جهتِ حرکت را می‌دهد — から خاستگاه را.
  c: «در» مکان را می‌دهد — から مبدأِ حرکت است.
feedback:
  f1Fa: から = از (خاستگاه).
  f2HintFa: かんこくから = از کره.
  f3ExplainFa: 〜から きました = از … آمدم.
assessmentRole: practice
referenceBlockId: blk-v2-card-kara
```
- هدف: `voc-kara`
- صوت: صوت جمله: かんこくから きました。
- Hint (F2): かんこくから = از کره.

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
promptFa: به صدا گوش بده — کدام ملیت؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: کره‌ای
  - id: c
    label: ژاپنی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん — «کان‌کوکوجین» را شنیدی (かんこくじん)، نه «چیووگوکو».
  c: ژاپنی = にほんじん — واژهٔ «کان‌کوکوجین» را شنیدی، نه «نی‌هونجین».
feedback:
  f1Fa: واژهٔ شنیده‌شده ん خیشومی داشت — مال کشوری جز چین و ژاپن نیست.
  f2HintFa: موراها را کامل بگو — «کان» آغازین را از دست نده.
  f3ExplainFa: かんこくじん = کره‌ای (اهل کره).
assessmentRole: practice
referenceBlockId: blk-v2-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): موراها را کامل بگو — «کان» آغازین را از دست نده.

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
promptFa: きました یعنی چه؟
promptJa: きました
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: می‌آید (اکنون)
  - id: b
    label: خواهد آمد
  - id: c
    label: آمد (گذشتهٔ مؤدبانه)
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: حال استعلایی است — شکل きます؛ این گذشته است.
  b: آینده در این سطح نیست.
feedback:
  f1Fa: きました = آمد (مؤدبانه، گذشته).
  f2HintFa: کیم دربارهٔ آمدنِ خودش می‌گوید — かんこくから …
  f3ExplainFa: かんこくから きました = از کره آمدم.
assessmentRole: practice
referenceBlockId: blk-v2-card-kimashita
```
- هدف: `voc-kimashita`
- صوت: —
- Hint (F2): کیم دربارهٔ آمدنِ خودش می‌گوید — かんこくから …

## بلوک 7 · `blk-v2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v2-wrap
kind: wrap-up
id: blk-v2-wrap
titleFa: ۳ واژهٔ تازه
itemsFa:
  - かんこくじん (کره‌ای) · から (از) · きました (آمد)
  - ۶ کارت مرور تازه ثبت شد.
```
