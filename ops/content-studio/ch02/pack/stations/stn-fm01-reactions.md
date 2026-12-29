---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-reactions
  type: expression
  order: 18
  core: true
  prerequisites:
    - stn-fm01-10-reconnect
    - stn-fm01-14-expression
  lineRefs:
    - s-first-meeting-01-l11
  objectiveCode: reaction-to-news
  teachesConcepts:
    - reaction-to-news
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - chrk-fm01-soodesuka
    - chrk-fm01-wakarimashita
titleFa: واکنش به اطلاعات تازه
objectiveFa: دو واکنش متفاوت را از نظر کارکرد تشخیص بده.
knowledge:
  taughtHere:
    - chrk-soodesuka
    - chrk-wakarimashita
    - reaction-to-news
  cumulativeBeforeCount: 597
  cumulativeCount: 568
---

# ایستگاه ۱۸ — واکنش به اطلاعات تازه

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: دو واکنش متفاوت را از نظر کارکرد تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-10-reconnect` · `stn-fm01-14-expression`
- خطوط مکالمه: `s-first-meeting-01-l11`
- در این ایستگاه تدریس می‌شود: `chrk-soodesuka` · `chrk-wakarimashita` · `reaction-to-news`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e18-card-soodesuka` — expression-card (کارت عبارت)
```yaml blk:blk-e18-card-soodesuka
kind: expression-card
id: blk-e18-card-soodesuka
expressionId: chrk-soodesuka
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e18-ret-1` — exercise (تمرین)
```yaml blk:blk-e18-ret-1
kind: exercise
id: blk-e18-ret-1
exerciseIds:
  - ex-fm01-e18-cloze
  - ex-fm01-e18-meaning
  - ex-fm01-e18-soodesuka
```

### سؤال `ex-fm01-e18-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e18-cloze
op: keep
id: ex-fm01-e18-cloze
type: cloze
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: 'جای خالی را پر کن: «آهان، این‌طور است.»'
promptJa: そう___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はい
  - id: b
    label: です
  - id: c
    label: ました
correctOptionId: b
clozeTokens:
  - そう
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はい پاسخ مثبت است، نه بخشی از این واکنش.
  c: ました پایان گذشتهٔ فعل است (わかりました).
production: null
feedback:
  f1Fa: واکنش به خبر تازه با «آهان، این‌طور است» گفته می‌شود.
  f2HintFa: بخش میانی این عبارت را انتخاب کن؛ همان کلمهٔ مؤدبانه‌ای که وسط واکنش می‌نشیند.
  f3ExplainFa: そうですか = آهان، این‌طور است.
assessmentRole: practice
referenceBlockId: blk-e18-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): بخش میانی این عبارت را انتخاب کن؛ همان کلمهٔ مؤدبانه‌ای که وسط واکنش می‌نشیند.

### سؤال `ex-fm01-e18-meaning` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-e18-meaning
op: keep
id: ex-fm01-e18-meaning
type: gist-select
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: 「そうですか» چه واکنشی نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: آهان، این‌طور است — واکنش به خبر تازه
  - id: b
    label: متوجه شدم — اعلام فهمیدن
  - id: c
    label: نه — ردّ حرف طرف
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اعلام فهمیدن با わかりました است.
  c: ردّ با いいえ است؛ そうですか خبر تازه را می‌پذیرد.
production: null
feedback:
  f1Fa: به خبر تازه گوش داده‌ای و می‌خواهی واکنشت را بگویی.
  f2HintFa: این عبارت نه اعلام فهمیدن است (わかりました) و نه ردّ (いいえ).
  f3ExplainFa: そうですか = «آهان، این‌طور است» — واکنش به خبر تازه.
assessmentRole: practice
referenceBlockId: blk-e18-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): این عبارت نه اعلام فهمیدن است (わかりました) و نه ردّ (いいえ).

### سؤال `ex-fm01-e18-soodesuka` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-e18-soodesuka
op: keep
id: ex-fm01-e18-soodesuka
type: produce-template
targetSkill: production
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: واکنش «آهان، این‌طور است» را با قطعات بساز.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks: null
correctOrder: null
chips:
  - id: s1
    ja: そう
  - id: s2
    ja: です
  - id: s3
    ja: か
acceptedChipOrder:
  - s1
  - s2
  - s3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'واکنش با سه بخش ساخته می‌شود: بخش اول، پایان‌بندی، نشانهٔ پرسش.'
  f2HintFa: سه بخش را به ترتیب بچین.
  f3ExplainFa: そうですか = آهان، این‌طور است.
assessmentRole: practice
referenceBlockId: blk-e18-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین.

## بلوک 3 · `blk-e18-card-wakarimashita` — expression-card (کارت عبارت)
```yaml blk:blk-e18-card-wakarimashita
kind: expression-card
id: blk-e18-card-wakarimashita
expressionId: chrk-wakarimashita
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 4 · `blk-e18-ret-2` — exercise (تمرین)
```yaml blk:blk-e18-ret-2
kind: exercise
id: blk-e18-ret-2
exerciseIds:
  - ex-fm01-e18-wakarimashita
```

### سؤال `ex-fm01-e18-wakarimashita` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۱ · practice
```yaml ex:ex-fm01-e18-wakarimashita
op: keep
id: ex-fm01-e18-wakarimashita
type: produce-template
targetSkill: production
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: «متوجه شدم» را با قطعات بساز.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks: null
correctOrder: null
chips:
  - id: w1
    ja: わかり
  - id: w2
    ja: ました
acceptedChipOrder:
  - w1
  - w2
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'دو بخش: ریشهٔ فعل و پایان گذشتهٔ مؤدبانه.'
  f2HintFa: دو بخش را به ترتیب بچین.
  f3ExplainFa: わかりました = متوجه شدم / فهمیدم.
assessmentRole: practice
referenceBlockId: blk-e18-card-wakarimashita
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): دو بخش را به ترتیب بچین.

## بلوک 5 · `blk-e18-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e18-wrap
kind: wrap-up
id: blk-e18-wrap
titleFa: دو واکنش، دو کارکرد
itemsFa:
  - そうですか = «آهان، این‌طور است» — واکنش به اطلاعات تازه.
  - わかりました = «متوجه شدم / فهمیدم» — اعلام فهمیدن.
  - این دو مترادف کامل نیستند؛ یکی واکنش به خبر است و دیگری اعلام فهمیدن.
```
