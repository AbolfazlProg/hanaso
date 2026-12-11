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
titleFa: پرسیدن و تأیید — ですか و ですね
objectiveFa: با ですか سؤال بساز و با ですね چیزی را که فهمیده‌ای مودبانه تأیید کن.
knowledge:
  taughtHere:
    - chrk-hai
    - gr-desu-qa
    - identity-question
    - listen-final-intonation
  cumulativeBeforeCount: 301
  cumulativeCount: 292
---

# ایستگاه ۵ — پرسیدن و تأیید — ですか و ですね

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: با ですか سؤال بساز و با ですね چیزی را که فهمیده‌ای مودبانه تأیید کن.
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
titleFa: سه پایانِ مهم برای یک جمله
bodyFa: 'پایان جمله به شنونده کمک می‌کند نوع جمله را تشخیص دهد: «です» برای بیان خبری، «ですか» جمله را پرسشی می‌کند (با جملهٔ خبری، پرسش بله/خیر می‌سازد) و «ですね» برای تأیید یا بازگوییِ مودبانهٔ چیزی است که گوینده برداشت کرده است. آهنگ صدا هم می‌تواند کمک کند، اما به‌تنهایی معیار مطمئنی نیست.'
structureTable:
  headers:
    - شکل
    - کاربرد
    - مثال
  rows:
    - - です
      - بیان خبر یا هویت
      - にほんじんです。
    - - ですか
      - ساخت پرسش
      - にほんじんですか。
    - - ですね
      - تأیید یا بازگوییِ مودبانه
      - ソラさんですね。
```

جدول ساختار (dir=rtl):

| شکل | کاربرد | مثال |
| --- | --- | --- |
| です | بیان خبر یا هویت | にほんじんです。 |
| ですか | ساخت پرسش | にほんじんですか。 |
| ですね | تأیید یا بازگوییِ مودبانه | ソラさんですね。 |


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
promptFa: 'جای خالی را کامل کن: «پس شما سورا-سان هستید.»'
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
  a: «です» فقط خبر ساده می‌دهد؛ اینجا گوینده دارد چیزی را تأیید می‌کند.
  b: «ですか» سؤال مستقیم می‌سازد، اما این جمله تأییدی است.
feedback:
  f1Fa: وقتی چیزی را شنیده‌ای و می‌خواهی برداشتت را مودبانه تأیید کنی، پایان‌بندیِ تأیید در جای خالی می‌نشیند.
  f2HintFa: معنی جمله «پس شما سورا-سان هستید» است؛ گوینده برداشت خود را تأیید می‌کند.
  f3ExplainFa: «ソラさんですね» یعنی «پس شما سورا-سان هستید». در اینجا ですね نقش تأییدی دارد.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): معنی جمله «پس شما سورا-سان هستید» است؛ گوینده برداشت خود را تأیید می‌کند.

## بلوک 5 · `blk-g2-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g2-examples
kind: example-set
id: blk-g2-examples
examples:
  - id: g2-ex-1
    role: anchor
    ja: ソラさんですね。ちゅうごくじんですか。
    reading: sora-san desu ne. chuugokujin desu ka.
    fa: پس شما سورا-سان هستید. آیا چینی هستید؟
    whyFa: 'این دو جمله در خط ۵ پشت سر هم آمده‌اند: ابتدا یامادا برداشتش را تأیید می‌کند و سپس سؤال می‌پرسد.'
    lineRef: s-first-meeting-01-l5
  - id: g2-ex-2
    role: near
    ja: あのかたは どなたですか。
    reading: anokata wa donata desu ka.
    fa: ایشان چه کسی هستند؟
    whyFa: در این جمله، ですか پرسش مودبانه می‌سازد؛ گوینده دربارهٔ شخص دیگری سؤال می‌کند.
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
promptFa: خط ۷ را گوش بده. این جمله سؤال است، خبر است یا تأیید؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: تأیید (ですね)
  - id: b
    label: خبر ساده (です)
  - id: c
    label: سؤال (ですか)
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: تأیید با ですね می‌آید و معمولاً آهنگ آخرش مثل سؤال بالا نمی‌رود.
  b: خبر ساده با です می‌آید و پایانش پایین‌تر است.
feedback:
  f1Fa: 'به آخر جمله گوش کن: اگر か بشنوی و آهنگ بالا برود، سؤال است.'
  f2HintFa: این جمله دربارهٔ «چه کسی بودن» یک نفر می‌پرسد.
  f3ExplainFa: پرسشِ «あのかたは どなたですか» شنیده می‌شود — پس سؤال است.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa` + `listen-final-intonation`
- صوت: —
- Hint (F2): این جمله دربارهٔ «چه کسی بودن» یک نفر می‌پرسد.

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
promptFa: 'جای خالی را کامل کن: «پس شما سورا-سان هستید. آیا چینی هستید؟»'
promptJa: ソラさんですね。ちゅうごくじん___。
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
correctOptionId: b
clozeTokens:
  - ソラさんですね。
  - ちゅうごくじん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «です» فقط جملهٔ خبری می‌سازد و در اینجا نشانهٔ سؤال را ندارد.
  c: «ですね» برداشت یا گفته‌ای را تأیید می‌کند؛ اینجا سؤال مستقیم می‌پرسیم.
feedback:
  f1Fa: جملهٔ اول برداشت گوینده را تأیید می‌کند؛ جملهٔ دوم یک سؤال است.
  f2HintFa: برای ساخت سؤال بله/خیر، ذرهٔ پرسش را در پایان جملهٔ دوم بیاور.
  f3ExplainFa: 'جملهٔ درست: «ソラさんですね。ちゅうごくじんですか»؛ یعنی «پس شما سورا-سان هستید. آیا چینی هستید؟».'
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): برای ساخت سؤال بله/خیر، ذرهٔ پرسش را در پایان جملهٔ دوم بیاور.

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
promptFa: با توجه به موضوعی که از قبل معلوم است، سؤال «استاد است؟» را بساز.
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
distractorRationaleFa: {}
feedback:
  f1Fa: برای پرسیدن سؤال بله/خیر، か را در پایان جمله می‌آوریم.
  f2HintFa: ابتدا «استاد»، سپس پایان‌بندی مؤدبانه و در آخر ذرهٔ پرسش.
  f3ExplainFa: «せんせいですか» یعنی «استاد است؟»؛ موضوع جمله از بافت گفتگو معلوم است.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): ابتدا «استاد»، سپس پایان‌بندی مؤدبانه و در آخر ذرهٔ پرسش.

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
promptFa: 'بساز: «آیا کیم هم چینی است؟» (پرسش دربارهٔ کیم — با も)'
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
  f1Fa: 'ترتیب: موضوع + «هم» → هویت → پایان‌بندی مودبانه → ذرهٔ پرسش.'
  f2HintFa: «も» روی موضوع می‌نشیند — بعد هویت و پرسش.
  f3ExplainFa: «キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟» — پرسش با «も».
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): «も» روی موضوع می‌نشیند — بعد هویت و پرسش.
