---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-05-grammar-qa
  type: grammar
  order: 5
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l7
  objectiveCode: identity-question
  teachesConcepts:
    - listen-final-intonation
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-desu-qa
    - chrk-fm01-hai
titleFa: پرسش ですか و تأیید ですね
objectiveFa: هویت را بپرس (ですか) و شنیده‌ات را تأیید کن (ですね)
knowledge:
  taughtHere:
    - chrk-hai
    - gr-desu-qa
    - identity-question
    - listen-final-intonation
  cumulativeBeforeCount: 301
  cumulativeCount: 292
---

# ایستگاه ۵ — پرسش ですか و تأیید ですね

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: هویت را بپرس (ですか) و شنیده‌ات را تأیید کن (ですね)
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l7`
- در این ایستگاه تدریس می‌شود: `chrk-hai` · `gr-desu-qa` · `identity-question` · `listen-final-intonation`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g2-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g2-dialogue
kind: dialogue-player
id: blk-g2-dialogue
lineTeaching: true
focusLineRefs:
  - s-first-meeting-01-l5
  - s-first-meeting-01-l7
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g2-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g2-rule
kind: rule-card
id: blk-g2-rule
patternJa: です / ですか / ですね
titleFa: سه شکل یک گزاره
bodyFa: 'به آخر です فقط یک ذره اضافه کن: か = سؤال شد؛ ね = «پس اینطور است، نه؟». آهنگ پایانی تمیزدهنده است.'
structureTable:
  headers:
    - شکل
    - کار
    - آهنگ پایانی
    - مثال
  rows:
    - - です
      - خبر
      - پایین
      - にほんじんです
    - - ですか
      - پرسش
      - بالا
      - にほんじんですか
    - - ですね
      - تأیید
      - نیمه‌پایین
      - ソラさんですね
```

جدول ساختار (dir=rtl):

| شکل | کار | آهنگ پایانی | مثال |
| --- | --- | --- | --- |
| です | خبر | پایین | にほんじんです |
| ですか | پرسش | بالا | にほんじんですか |
| ですね | تأیید | نیمه‌پایین | ソラさんですね |


## بلوک 3 · `blk-g2-card-hai` — expression-card (کارت عبارت)
```yaml blk:blk-g2-card-hai
kind: expression-card
id: blk-g2-card-hai
expressionId: chrk-hai
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 4 · `blk-g2-engage-1` — exercise (تمرین)
```yaml blk:blk-g2-engage-1
kind: exercise
id: blk-g2-engage-1
exerciseIds:
  - ex-fm01-g2-engage-1
```

### سؤال `ex-fm01-g2-engage-1` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g2-engage-1
op: keep
id: ex-fm01-g2-engage-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: 'جای خالی: «پس سورا هستید»'
promptJa: ソラさん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ですか
  - id: c
    label: ですね
correctOptionId: c
clozeTokens:
  - ソラさん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: です خبر ساده است — این‌جا «پس سورا هستید، نه؟» می‌خواهی.
  b: پرسش نیست — خبرِ شنیده‌ات را تأیید می‌کنی.
feedback:
  f1Fa: «پس …» یعنی تأیید شنیده‌ها — پایانهٔ تأکیدی می‌خواهد، نه پرسش و نه خبر ساده.
  f2HintFa: 'جدول قاعده: ردیفِ تأیید — همان که «پس اینطور است، نه؟» می‌سازد.'
  f3ExplainFa: ソラさんですね — «پس سورا هستید» (تأیید؛ آهنگ نیمه‌پایین).
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): جدول قاعده: ردیفِ تأیید — همان که «پس اینطور است، نه؟» می‌سازد.

## بلوک 5 · `blk-g2-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g2-examples
kind: example-set
id: blk-g2-examples
examples:
  - id: g2-ex-1
    role: anchor
    ja: ソラさんですね。ちゅうごくじんですか。
    reading: sora-san desu ne. chuugokujin desu ka.
    fa: پس سورا هستید. چینی هستید؟
    whyFa: بهترین جفتِ آموزشی مکالمه — هر دو در خط ۵.
    lineRef: s-first-meeting-01-l5
  - id: g2-ex-2
    role: near
    ja: あのかたは どなたですか。
    reading: anokata wa donata desu ka.
    fa: آن شخص کیست؟
    whyFa: پرسش مؤدبانه با همین الگو (خط ۷).
    lineRef: s-first-meeting-01-l7
```

## بلوک 6 · `blk-g2-drill-aud` — exercise (تمرین)
```yaml blk:blk-g2-drill-aud
kind: exercise
id: blk-g2-drill-aud
exerciseIds:
  - ex-fm01-g2-aud-1
```

### سؤال `ex-fm01-g2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-g2-aud-1
op: keep
id: ex-fm01-g2-aud-1
type: audio-meaning
targetSkill: listening
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
  - listen-final-intonation
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: 'گوش بده: این جمله پرسش است یا تأیید؟ (خط ۷)'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: تأیید (ですね)
  - id: b
    label: خبر (です)
  - id: c
    label: پرسش (ですか)
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: تأیید (ですね) با آهنگ نیمه‌پایان می‌آید — این جمله با か و آهنگ بالا تمام شد.
  b: خبر (です) با آهنگ پایین تمام می‌شود — شنیده‌شده بالا تمام شد.
feedback:
  f1Fa: آهنگ پایانی بالا بود → پرسش با か.
  f2HintFa: 'به آخر جمله گوش کن: بالا = پرسش، پایین = خبر/تأیید.'
  f3ExplainFa: あのかたは どなたですか — با か و آهنگ بالاتمام می‌شود.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa` + `listen-final-intonation`
- صوت: —
- Hint (F2): به آخر جمله گوش کن: بالا = پرسش، پایین = خبر/تأیید.

## بلوک 7 · `blk-g2-drill` — exercise (تمرین)
```yaml blk:blk-g2-drill
kind: exercise
id: blk-g2-drill
exerciseIds:
  - ex-fm01-g2-cloze-1
  - ex-fm01-g2-prod-1
  - ex-fm01-g2-prod-2
```

### سؤال `ex-fm01-g2-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-g2-cloze-1
op: keep
id: ex-fm01-g2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: 'جای خالی: «پس سورا هستید، نه؟ — چینی هستید؟»'
promptJa: ソラさんですね。ちゅうごくじん___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ですか
  - id: c
    label: ですね
correctOptionId: a
clozeTokens:
  - ソラさん
  - ですね
  - 。
  - ちゅうごくじん
  - null
  - か
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: پیش از か دوبار پرسش‌ساز می‌شود — جمله か را دارد؛ です کافی است.
  c: ね تأییدِ شنیده‌هاست — این‌جا پرسش با か ساخته می‌شود.
feedback:
  f1Fa: 'خالی در جملهٔ پرسشی است: گزاره + か.'
  f2HintFa: جملهٔ نمایش‌داده با か تمام می‌شود — جای خالی، گزارهٔ پرسش است.
  f3ExplainFa: ソラさんですね (تأیید) + ちゅうごくじんですか (پرسش).
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): جملهٔ نمایش‌داده با か تمام می‌شود — جای خالی، گزارهٔ پرسش است.

### سؤال `ex-fm01-g2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g2-prod-1
op: keep
id: ex-fm01-g2-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: 'بساز: «[او] استاد است؟» — پرسش مؤدبانه'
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
  - id: q1
    ja: せんせい
  - id: q2
    ja: です
  - id: q3
    ja: か
acceptedChipOrder:
  - q1
  - q2
  - q3
distractorRationaleFa: null
feedback:
  f1Fa: پرسش مؤدبانه است — پایانهٔ پرسشی می‌خواهد، نه تأکید.
  f2HintFa: 'ترتیب: هویت، بعد پایان‌بندی مؤدبانه، بعد ذرهٔ پرسش.'
  f3ExplainFa: せんせいですか = استاد است؟ (آهنگ پایانی بالا).
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): ترتیب: هویت، بعد پایان‌بندی مؤدبانه، بعد ذرهٔ پرسش.

### سؤال `ex-fm01-g2-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g2-prod-2
op: keep
id: ex-fm01-g2-prod-2
type: produce-template
targetSkill: production
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: 'بساز: «خانم کیم هم چینی است؟» (پرسش دربارهٔ کیم — با も)'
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
  - id: m1
    ja: キムさんも
  - id: m2
    ja: ちゅうごくじん
  - id: m3
    ja: です
  - id: m4
    ja: か
acceptedChipOrder:
  - m1
  - m2
  - m3
  - m4
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب: موضوع + «هم» → هویت → پایان‌بندی مؤدبانه → ذرهٔ پرسش.'
  f2HintFa: «هم» روی موضوع می‌نشیند — بعد هویت و پرسش.
  f3ExplainFa: キムさんも ちゅうごくじんですか — پرسش با も.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): «هم» روی موضوع می‌نشیند — بعد هویت و پرسش.
