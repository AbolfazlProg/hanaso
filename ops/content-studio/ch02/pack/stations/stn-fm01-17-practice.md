---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-17-practice
  type: practice
  order: 17
  core: true
  prerequisites:
    - stn-fm01-16-grammar-kara
    - stn-fm01-15-listen
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: identity-vocab-core
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.7
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین — ترکیب بخش اول و دوم
objectiveFa: الگوهای بخش اول و دوم را کنار هم تمرین کنی.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 323
  cumulativeCount: 288
---

# ایستگاه ۱۷ — تمرین — ترکیب بخش اول و دوم

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: الگوهای بخش اول و دوم را کنار هم تمرین کنی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-16-grammar-kara` · `stn-fm01-15-listen`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p2-c1` — exercise (تمرین)
```yaml blk:blk-p2-c1
kind: exercise
id: blk-p2-c1
exerciseIds:
  - ex-fm01-p2-c1-decode-1
  - ex-fm01-p2-c1-decode-2
```

### سؤال `ex-fm01-p2-c1-decode-1` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-p2-c1-decode-1
op: keep
id: ex-fm01-p2-c1-decode-1
type: kana-decode
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts:
  - voc-daigaku
lineRef: null
difficulty: 1
promptFa: برای شروع، واژه را بخوان و خوانش درستش را انتخاب کن.
promptJa: だいがく
promptJaReading: daigaku
audio: null
audioLineRef: null
options:
  - id: a
    label: daigaki
  - id: b
    label: digaku
  - id: c
    label: daigaku
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پایان واژه «く» است، نه «ki».
  b: بخش «だい» کشیده است و نباید کوتاه خوانده شود.
feedback:
  f1Fa: به کشیدگی و موراهای واژه دقت کن.
  f2HintFa: 'تکه‌ها: だ + い + が + く.'
  f3ExplainFa: خوانش درست «daigaku» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): تکه‌ها: だ + い + が + く.

### سؤال `ex-fm01-p2-c1-decode-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-fm01-p2-c1-decode-2
op: keep
id: ex-fm01-p2-c1-decode-2
type: kana-decode
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - voc-kankokujin
lineRef: null
difficulty: 2
promptFa: برای شروع، واژه را بخوان و خوانش درستش را انتخاب کن.
promptJa: かんこくじん
promptJaReading: kankokujin
audio: null
audioLineRef: null
options:
  - id: a
    label: kankokujin
  - id: b
    label: kakokujin
  - id: c
    label: kankojin
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «ん» را حذف نکن.
  c: «く» را حذف نکن.
feedback:
  f1Fa: این واژه چند مورا دارد و «ん» هم در آن هست.
  f2HintFa: 'تکه‌ها: か + ん + こ + く + じ + ん.'
  f3ExplainFa: خوانش درست «kankokujin» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-kankokujin`
- صوت: —
- Hint (F2): تکه‌ها: か + ん + こ + く + じ + ん.

## بلوک 2 · `blk-p2-c2` — exercise (تمرین)
```yaml blk:blk-p2-c2
kind: exercise
id: blk-p2-c2
exerciseIds:
  - ex-fm01-p2-c2-cloze-1
  - ex-fm01-p2-c2-guide-1
  - ex-fm01-p2-c2-prod-1
  - ex-fm01-p2-c2-prod-2
```

### سؤال `ex-fm01-p2-c2-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-p2-c2-cloze-1
op: keep
id: ex-fm01-p2-c2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: اگر پیش‌تر گفته شده باشد که شخص دیگری ایرانی است، جملهٔ «من هم ایرانی هستم» را کامل کن.
promptJa: わたし___ イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: も
  - id: c
    label: ね
correctOptionId: b
clozeTokens:
  - わたし
  - null
  - イランじんです
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «は» معنی «هم» نمی‌دهد.
  c: «ね» در این جای جمله قرار نمی‌گیرد.
feedback:
  f1Fa: در این جمله می‌خواهی خودت را به گروه قبلی اضافه کنی.
  f2HintFa: برای رساندن معنی «هم»، در این الگو از も استفاده می‌شود.
  f3ExplainFa: «わたしも イランじんです» یعنی «من هم ایرانی هستم».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): برای رساندن معنی «هم»، در این الگو از も استفاده می‌شود.

### سؤال `ex-fm01-p2-c2-guide-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p2-c2-guide-1
op: keep
id: ex-fm01-p2-c2-guide-1
type: produce-template
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - gr-desu-identity
lineRef: null
difficulty: 2
promptFa: جملهٔ «از آشنایی خوشبختم؛ من استاد هستم» را بساز.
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
  - id: gs1
    ja: はじめまして、
  - id: gs2
    ja: わたしは
  - id: gs3
    ja: せんせいです。
acceptedChipOrder:
  - gs1
  - gs2
  - gs3
distractorRationaleFa: {}
feedback:
  f1Fa: این یک معرفی کوتاه دو‌بخشی است.
  f2HintFa: اول عبارت شروع آشنایی می‌آید، بعد جملهٔ معرفی.
  f3ExplainFa: 'جملهٔ درست: «はじめまして、わたしは せんせいです».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `self-intro-production` + `gr-desu-identity`
- صوت: —
- Hint (F2): اول عبارت شروع آشنایی می‌آید، بعد جملهٔ معرفی.

### سؤال `ex-fm01-p2-c2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-p2-c2-prod-1
op: keep
id: ex-fm01-p2-c2-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: جملهٔ «کیم چینی نیست؛ اهل کرهٔ جنوبی است» را بساز.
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
  - id: x1
    ja: キムさんは
  - id: x2
    ja: ちゅうごくじんでは
  - id: x3
    ja: ありません。
  - id: x4
    ja: かんこくじんです。
acceptedChipOrder:
  - x1
  - x2
  - x3
  - x4
distractorRationaleFa: {}
feedback:
  f1Fa: اول جملهٔ منفی را کامل کن؛ سپس اطلاعات درست را بگو.
  f2HintFa: پس از ちゅうごくじん، عبارت では ありません می‌آید.
  f3ExplainFa: «キムさんは ちゅうごくじんでは ありません。かんこくじんです» یعنی «کیم چینی نیست؛ اهل کرهٔ جنوبی است».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): پس از ちゅうごくじん، عبارت では ありません می‌آید.

### سؤال `ex-fm01-p2-c2-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-p2-c2-prod-2
op: keep
id: ex-fm01-p2-c2-prod-2
type: produce-template
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - gr-desu-identity
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 3
promptFa: 'برای تمرین، این دو جملهٔ نمونه را بساز: «من ایرانی هستم. از ایران آمده‌ام.»'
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
  - id: si1
    ja: わたしは
  - id: si2
    ja: イランじんです。
  - id: si3
    ja: イランから
  - id: si4
    ja: きました。
acceptedChipOrder:
  - si1
  - si2
  - si3
  - si4
distractorRationaleFa: {}
feedback:
  f1Fa: در جملهٔ اول هویت را می‌گویی و در جملهٔ دوم خاستگاه را.
  f2HintFa: جملهٔ اول با です و جملهٔ دوم با きました تمام می‌شود.
  f3ExplainFa: «わたしは イランじんです。イランから きました» یعنی «من ایرانی هستم. از ایران آمده‌ام».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `self-intro-production` + `gr-desu-identity` · `gr-kara-kimashita`
- صوت: —
- Hint (F2): جملهٔ اول با です و جملهٔ دوم با きました تمام می‌شود.

## بلوک 3 · `blk-p2-c3` — exercise (تمرین)
```yaml blk:blk-p2-c3
kind: exercise
id: blk-p2-c3
exerciseIds:
  - ex-fm01-p2-c3-cloze-1
  - ex-fm01-p2-c3-cloze-2
  - ex-fm01-p2-c3-order-1
```

### سؤال `ex-fm01-p2-c3-cloze-1` — cloze (جای‌خالی الگو) · d۳ · practice
```yaml ex:ex-fm01-p2-c3-cloze-1
op: keep
id: ex-fm01-p2-c3-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 3
promptFa: 'جای خالی‌ها را کامل کن: «آیا کیم هم چینی است؟»'
promptJa: キムさん___ ちゅうごくじんです___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: も + か
  - id: b
    label: は + ね
  - id: c
    label: は + か
correctOptionId: a
clozeTokens:
  - キムさん
  - null
  - ちゅうごくじんです
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این گزینه هم «هم» را نمی‌رساند و هم سؤال بله/خیر نمی‌سازد.
  c: این گزینه سؤال می‌سازد، اما معنی «هم» را ندارد.
feedback:
  f1Fa: این جمله هم معنی «هم» دارد و هم یک سؤال بله/خیر است.
  f2HintFa: برای «هم» از も و برای سؤال از か استفاده کن.
  f3ExplainFa: «キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa` + `gr-mo`
- صوت: —
- Hint (F2): برای «هم» از も و برای سؤال از か استفاده کن.

### سؤال `ex-fm01-p2-c3-cloze-2` — cloze (جای‌خالی الگو) · d۳ · practice
```yaml ex:ex-fm01-p2-c3-cloze-2
op: keep
id: ex-fm01-p2-c3-cloze-2
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-desu-identity
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: تأیید یا نفی؟ «علی ایرانی است» / «علی ژاپنی نیست»
promptJa: アリさんは イランじん___。にほんじん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では ありません + です
  - id: b
    label: です + です
  - id: c
    label: です + では ありません
correctOptionId: c
clozeTokens:
  - アリさんは
  - イランじん
  - null
  - 。
  - にほんじん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: برعکس شد!
  b: جملهٔ دوم نفی لازم دارد.
feedback:
  f1Fa: اولی خبر مثبت، دومی نفی.
  f2HintFa: ایرانی است / ژاپنی نیست.
  f3ExplainFa: イランじんです。にほんじんでは ありません。
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen` + `gr-desu-identity`
- صوت: —
- Hint (F2): ایرانی است / ژاپنی نیست.

### سؤال `ex-fm01-p2-c3-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۳ · practice
```yaml ex:ex-fm01-p2-c3-order-1
op: keep
id: ex-fm01-p2-c3-order-1
type: dialogue-order
targetSkill: expression
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
  - chrk-hajimemashite
lineRef: s-first-meeting-01-l12
difficulty: 3
promptFa: جمله‌های معرفی کیم (خط ۱۲) را به ترتیب درست بچین.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: y1
    ja: はじめまして、キムです。
  - id: y2
    ja: かんこくから きました。
  - id: y3
    ja: よろしく おねがいします。
correctOrder:
  - y1
  - y2
  - y3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: معرفی کوتاه با سلام شروع می‌شود و به فرمول پایانی می‌رسد.
  f2HintFa: اول شروع آشنایی و نام، بعد خاستگاه، بعد جملهٔ پایان معرفی.
  f3ExplainFa: 'ترتیب درست همان معرفی کیم است: «はじめまして、キムです。かんこくから きました。よろしく おねがいします».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-kara-kimashita` + `chrk-hajimemashite`
- صوت: —
- Hint (F2): اول شروع آشنایی و نام، بعد خاستگاه، بعد جملهٔ پایان معرفی.

## بلوک 4 · `blk-p2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p2-wrap
kind: wrap-up
id: blk-p2-wrap
titleFa: جمع‌بندی تمرین
itemsFa:
  - حالا می‌توانی هویت، سؤال، «هم»، منفی و خاستگاه را در جمله‌های کوتاه واقعی استفاده کنی.
  - در مرحلهٔ بعد، یک موقعیت واقعی‌تر را تمرین می‌کنی.
```
