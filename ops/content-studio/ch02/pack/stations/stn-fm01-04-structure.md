---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-04-structure
  type: structure
  order: 5
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l6
  objectiveCode: sov-bridge-persian
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: چه وقت می‌توان موضوع را نگفت؟
objectiveFa: بفهم حذف موضوع ممکن است، اما اجباری نیست.
knowledge:
  taughtHere:
    - sov-bridge-persian
  cumulativeBeforeCount: 576
  cumulativeCount: 566
---

# ایستگاه ۵ — چه وقت می‌توان موضوع را نگفت؟

- نوع: `structure` · هسته: بله · زمان: ~۳′
- هدف: بفهم حذف موضوع ممکن است، اما اجباری نیست.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l6`
- در این ایستگاه تدریس می‌شود: `sov-bridge-persian`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-st5-scene` — scene (کارت صحنه)
```yaml blk:blk-st5-scene
kind: scene
id: blk-st5-scene
titleFa: دو جمله، یک معنی
bodyFa: اگر از موقعیت معلوم باشد که گوینده دربارهٔ خودش حرف می‌زند، هر دو جمله می‌توانند «من ایرانی‌ام» را برسانند.
```

## بلوک 2 · `blk-st5-rule` — rule-card (کارت قاعده)
```yaml blk:blk-st5-rule
kind: rule-card
id: blk-st5-rule
patternJa: A は B です
titleFa: حذف موضوع، انتخاب است
bodyFa: وقتی از موقعیت معلوم است دربارهٔ چه کسی حرف می‌زنی، لازم نیست موضوع را تکرار کنی. اگر برای وضوح لازم است، آن را بگو. حذف موضوع ممکن است، اما همیشگی و اجباری نیست.
structureTable:
  headers:
    - جمله
    - معنی
  rows:
    - - わたしは イランじんです
      - من ایرانی‌ام
    - - イランじんです
      - ایرانی‌ام (موضوع حذف شده)
```

جدول ساختار (dir=rtl):

| جمله | معنی |
| --- | --- |
| わたしは イランじんです | من ایرانی‌ام |
| イランじんです | ایرانی‌ام (موضوع حذف شده) |


## بلوک 3 · `blk-st5-drill-1` — exercise (تمرین)
```yaml blk:blk-st5-drill-1
kind: exercise
id: blk-st5-drill-1
exerciseIds:
  - ex-fm01-st5-omit-cloze
  - ex-fm01-st5-produce
```

### سؤال `ex-fm01-st5-omit-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-st5-omit-cloze
op: keep
id: ex-fm01-st5-omit-cloze
type: cloze
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: اگر در جملهٔ قبل گفته‌ای «من ایرانی‌ام»، در جملهٔ بعدی لازم نیست ___ را تکرار کنی.
promptJa: （わたしは）イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さん
  - id: b
    label: わたしは
  - id: c
    label: じん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: さん پسوند نام دیگران است، نه موضوع جمله.
  c: じん بخش واژهٔ ملیت است و حذف نمی‌شود.
production: null
feedback:
  f1Fa: موضوع جمله همان «من» است و از بافت معلوم است.
  f2HintFa: واژه‌ای که موضوع را می‌سازد، همین است.
  f3ExplainFa: در بافت روشن، わたしは می‌تواند حذف شود؛ حذف موضوع ممکن است، اما اجباری نیست.
assessmentRole: practice
referenceBlockId: blk-st5-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): واژه‌ای که موضوع را می‌سازد، همین است.

### سؤال `ex-fm01-st5-produce` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-st5-produce
op: keep
id: ex-fm01-st5-produce
type: produce-template
targetSkill: production
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: جملهٔ «من ایرانی‌ام» را با قطعات بساز؛ این‌بار موضوع را هم بگو.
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
  - id: t1
    ja: わたしは
  - id: t2
    ja: イランじん
  - id: t3
    ja: です
acceptedChipOrder:
  - t1
  - t2
  - t3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع، اطلاعات، پایان‌بندی.
  f2HintFa: سه بخش را به ترتیب بچین.
  f3ExplainFa: わたしは イランじんです — گفتن موضوع همیشه درست است؛ حذف فقط یک انتخاب در بافت روشن است.
assessmentRole: practice
referenceBlockId: blk-st5-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین.

## بلوک 4 · `blk-st5-drill-2` — exercise (تمرین)
```yaml blk:blk-st5-drill-2
kind: exercise
id: blk-st5-drill-2
exerciseIds:
  - ex-fm01-st5-which-omitted
  - ex-fm01-st5-order
```

### سؤال `ex-fm01-st5-which-omitted` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-st5-which-omitted
op: keep
id: ex-fm01-st5-which-omitted
type: response-select
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: کدام جمله موضوع را حذف کرده است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: イランじんです。
  - id: b
    label: わたしは イランじんです。
  - id: c
    label: ソラさんは ちゅうごくじんです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این جمله わたしは دارد؛ موضوع حذف نشده.
  c: این جمله ソラさんは دارد؛ موضوع حذف نشده.
production: null
feedback:
  f1Fa: 'به آغاز جمله‌ها نگاه کن: کدام جمله わたしは ندارد؟'
  f2HintFa: در یکی از جمله‌ها خبری از わたし یا わたしは نیست.
  f3ExplainFa: イランじんです موضوع را حذف کرده؛ دو جملهٔ دیگر موضوع را صریح گفته‌اند.
assessmentRole: practice
referenceBlockId: blk-st5-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): در یکی از جمله‌ها خبری از わたし یا わたしは نیست.

### سؤال `ex-fm01-st5-order` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-st5-order
op: keep
id: ex-fm01-st5-order
type: word-order
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: قطعات «یامادا ژاپنی است» را به ترتیب ژاپنی مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: o1
    ja: やまだは
  - id: o2
    ja: にほんじん
  - id: o3
    ja: です
correctOrder:
  - o1
  - o2
  - o3
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع اول، پایان‌بندی آخر.
  f2HintFa: همان ترتیب سادهٔ خبری را بچین.
  f3ExplainFa: やまだは にほんじんです = یامادا ژاپنی است.
assessmentRole: practice
referenceBlockId: blk-st5-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): همان ترتیب سادهٔ خبری را بچین.

## بلوک 5 · `blk-st5-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-st5-wrap
kind: wrap-up
id: blk-st5-wrap
titleFa: حذف، انتخاب است نه قانون
itemsFa:
  - در بافت روشن می‌توان わたしは را نگفتی؛ اما گفتن آن همیشه درست است.
  - ژاپنی همیشه ضمیر را حذف نمی‌کند و گفتن わたしは اشتباه نیست.
```
