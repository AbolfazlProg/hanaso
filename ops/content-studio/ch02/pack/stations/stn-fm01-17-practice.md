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
titleFa: تمرین — درهم‌آمیزی دو بخش
objectiveFa: 'الگوهای هر دو بخش را کنار هم بازیابی کن: は/も · ですか/ではありません · خاستگاه'
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 323
  cumulativeCount: 288
---

# ایستگاه ۱۷ — تمرین — درهم‌آمیزی دو بخش

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: الگوهای هر دو بخش را کنار هم بازیابی کن: は/も · ですか/ではありません · خاستگاه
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
promptFa: 'گرم‌کردن — واژهٔ «دانشگاه» را بخوان:'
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
  a: پایان واژه く است، نه き — «داایگاکی» نیست.
  b: だい واکهٔ کشیده دارد (دای) — digaku آن را کوتاه کرده.
feedback:
  f1Fa: 'موراها را کامل بگو: だいがく (دایگاکو).'
  f2HintFa: だ+い+が+く.
  f3ExplainFa: だいがく = daigaku = دانشگاه.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): だ+い+が+く.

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
promptFa: 'گرم‌کردن — واژهٔ «کره‌ای» را بخوان:'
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
  b: ん را نیفکن!
  c: く را رها نکن.
feedback:
  f1Fa: 'موراها را کامل بگو: かんこくじん (کان‌کوکوجین).'
  f2HintFa: か+ん+こ+く+じ+ん.
  f3ExplainFa: かんこくじん = kankokujin = کره‌ای.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-kankokujin`
- صوت: —
- Hint (F2): か+ん+こ+く+じ+ん.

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
promptFa: «من هم ایرانی‌ام» — جای خالی؟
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
  a: は معنی «هم» ندارد.
  c: ね تأکید است، جای موضوع نیست.
feedback:
  f1Fa: معنی «هم» با も ساخته می‌شود.
  f2HintFa: مثل کیم/سورا — به همان گروه اضافه شدن.
  f3ExplainFa: わたしも イランじんです = من هم ایرانی‌ام.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): مثل کیم/سورا — به همان گروه اضافه شدن.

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
promptFa: گرم‌کردنِ معرفی — «از آشنایی خوشبختم؛ من استاد هستم.»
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
distractorRationaleFa: null
feedback:
  f1Fa: 'سه تکه: آیینِ آشنایی + موضوع + هویت.'
  f2HintFa: فرمولِ آشنایی را اول بگذار.
  f3ExplainFa: はじめまして、わたしは せんせいです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `self-intro-production` + `gr-desu-identity`
- صوت: —
- Hint (F2): فرمولِ آشنایی را اول بگذار.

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
promptFa: 'بساز: «[او] استاد دانشگاه نیست. دانشجو است.»'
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
    ja: だいがくの せんせいでは
  - id: x2
    ja: ありません
  - id: x3
    ja: がくせいです
acceptedChipOrder:
  - x1
  - x2
  - x3
distractorRationaleFa: {}
feedback:
  f1Fa: نفی کامل + خبر درست.
  f2HintFa: اول تکه‌های «نیست»، بعد هویتِ درست.
  f3ExplainFa: だいがくの せんせいでは ありません。がくせいです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): اول تکه‌های «نیست»، بعد هویتِ درست.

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
promptFa: 'معرفی کامل خودت را بساز: «[من] ایرانی‌ام. از ایران آمده‌ام.»'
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
  f1Fa: 'دو جمله: هویت + خاستگاه.'
  f2HintFa: اول です، بعد きました.
  f3ExplainFa: わたしは イランじんです。イランから きました。
assessmentRole: practice
referenceBlockId: null
```
- هدف: `self-intro-production` + `gr-desu-identity` · `gr-kara-kimashita`
- صوت: —
- Hint (F2): اول です، بعد きました.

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
promptFa: 'میان は と も و پرسش: «آیا یامادا هم استاد است؟»'
promptJa: やまださん___ だいがくの せんせい___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: も + ですか
  - id: b
    label: は + です
  - id: c
    label: も + ですね
correctOptionId: a
clozeTokens:
  - やまださん
  - null
  - だいがくの
  - せんせい
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «هم» لازم است + پرسش لازم است.
  c: ね تأیید است.
feedback:
  f1Fa: 'دو تصمیم: افزوده (も) + نوع جمله (پرسش).'
  f2HintFa: «هم» + آهنگ بالا.
  f3ExplainFa: やまださんも だいがくの せんせいですか.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa` + `gr-mo`
- صوت: —
- Hint (F2): «هم» + آهنگ بالا.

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
promptFa: معرفی کامل کیم را بچین (خط ۱۲)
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
  f1Fa: 'آیین معرفی: خوشبختم → خاستگاه → یوروشیکو.'
  f2HintFa: خوشبختم → خاستگاه → یوروشیکو.
  f3ExplainFa: はじめまして、キムです。かんこくから きました。よろしく おねがいします。
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-kara-kimashita` + `chrk-hajimemashite`
- صوت: —
- Hint (F2): خوشبختم → خاستگاه → یوروشیکو.

## بلوک 4 · `blk-p2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p2-wrap
kind: wrap-up
id: blk-p2-wrap
titleFa: هر دو بخش تثبیت شد
itemsFa:
  - 'حالا هر دو واحد داری: هویت + پرسش + «هم» + نفی + خاستگاه.'
  - 'گام بعد: بازگشت به کل مکالمه و گیت فهم — «این مکالمه را فهمیدی» منتظر توست.'
```
