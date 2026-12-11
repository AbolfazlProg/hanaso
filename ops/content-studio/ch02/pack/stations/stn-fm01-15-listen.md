---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-15-listen
  type: listen
  order: 15
  core: true
  prerequisites:
    - stn-fm01-11-vocab2
    - stn-fm01-14-expression
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l11
    - s-first-meeting-01-l12
  objectiveCode: listen-vowel-length
  teachesConcepts:
    - listen-nasal-mora
    - listen-final-intonation
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: گوشِ دوم — ん خیشومی و آهنگ ردّ مؤدب
objectiveFa: かんこく را از かこく تمیز بده و ردّ مؤدبانه را بشناس
knowledge:
  taughtHere:
    - listen-nasal-mora
  cumulativeBeforeCount: 320
  cumulativeCount: 289
---

# ایستگاه ۱۵ — گوشِ دوم — ん خیشومی و آهنگ ردّ مؤدب

- نوع: `listen` · هسته: بله · زمان: ~۳′
- هدف: かんこく را از かこく تمیز بده و ردّ مؤدبانه را بشناس
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2` · `stn-fm01-14-expression`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `listen-nasal-mora`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l2-task` — listening-task (تکلیف شنیداری)
```yaml blk:blk-l2-task
kind: listening-task
id: blk-l2-task
taskId: listen-2
titleFa: گوشِ دوم
bodyFa: 'در این درس دوباره فقط با گوش کار می‌کنی: اول مورای خیشومی ん را می‌آموزی، بعد بدون دیدن متن، با صدا پاسخ می‌دهی. دکمهٔ پخش هر پرسش، همان چیزی را که باید بشنوی پخش می‌کند.'
```

## بلوک 2 · `blk-l2-nm-rule` — rule-card (کارت قاعده)
```yaml blk:blk-l2-nm-rule
kind: rule-card
id: blk-l2-nm-rule
patternJa: かんこく ↔ かこく
titleFa: مورای خیشومی — ん
bodyFa: 'در ژاپنی ん یک مورای کامل است، مثل هر صدای دیگر. かんこく (کره) چهار مورا دارد: か+ん+こ+く — اگر ん را جا بیندازی، かこく می‌ماند که واژه نیست. همین ん را در かんこくじん (کره‌ای) هم می‌شنوی.'
structureTable:
  headers:
    - درست (با ん)
    - نادرست (بدون ん)
    - شنیدن
  rows:
    - - かんこく — کان‌کوکو (کره)، ۴ مورا
      - かこく — واژه نیست
      - کانْ…کو — ん کامل ادا می‌شود
    - - かんこくじん — کان‌کوکوجین (کره‌ای)
      - かここじん — واژه نیست
      - همان ん، داخل واژهٔ ملیت
listenWords:
  - かんこく
  - かんこくじん
listenNoteFa: صدای شکل‌های درست پخش می‌شود؛ شکل‌های نادرست واژه نیستند و صدای ثبت‌شده ندارند.
persianBridgeFa: 'مثل فارسی: در «فانوس»، «ن» یک صدای کامل است — حذفش کنی «فاوس» می‌شود، بی‌معنا.'
```

جدول ساختار (dir=rtl):

| درست (با ん) | نادرست (بدون ん) | شنیدن |
| --- | --- | --- |
| かんこく — کان‌کوکو (کره)، ۴ مورا | かこく — واژه نیست | کانْ…کو — ん کامل ادا می‌شود |
| かんこくじん — کان‌کوکوجین (کره‌ای) | かここじん — واژه نیست | همان ん، داخل واژهٔ ملیت |


## بلوک 3 · `blk-l2-engage-1` — exercise (تمرین)
```yaml blk:blk-l2-engage-1
kind: exercise
id: blk-l2-engage-1
exerciseIds:
  - ex-fm01-l2-engage-1
```

### سؤال `ex-fm01-l2-engage-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l2-engage-1
op: keep
id: ex-fm01-l2-engage-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-nasal-mora
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'گوش بده: واژهٔ «کره» را با کدام شکل شنیدی؟'
promptJa: null
promptJaReading: null
audio:
  unit: word-form
  text: かんこく
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: かんこく
  - id: b
    label: かこく
  - id: c
    label: かここ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: かこく مورای خیشومی ん را جا انداخته — «کاکوک» باقی می‌ماند.
  c: かここ مورای پایانی く را جا انداخته — شنیده‌شده کامل بود.
feedback:
  f1Fa: شنیده‌شده چهار مورا داشت — یکی از آن‌ها صدای خیشومی بود.
  f2HintFa: 'قاعدهٔ همین درس: ん یک مورای کامل است، وسطِ همین واژه.'
  f3ExplainFa: かんこく = kankoku = کره — با مورای خیشومی ん.
assessmentRole: practice
referenceBlockId: blk-l2-nm-rule
```
- هدف: `voc-kankokujin` + `listen-nasal-mora`
- صوت: صوت مستقل فرمِ かんこく (خانوادهٔ voc-kankokujin)
- Hint (F2): قاعدهٔ همین درس: ん یک مورای کامل است، وسطِ همین واژه.

## بلوک 4 · `blk-l2-drill-1` — exercise (تمرین)
```yaml blk:blk-l2-drill-1
kind: exercise
id: blk-l2-drill-1
exerciseIds:
  - ex-fm01-l2-aud-1
```

### سؤال `ex-fm01-l2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-l2-aud-1
op: keep
id: ex-fm01-l2-aud-1
type: audio-meaning
targetSkill: listening
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
  - listen-final-intonation
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: 'گوش بده (خط ۹): یامادا چه نوع جمله‌ای گفت؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: خبر ساده
  - id: b
    label: پرسش با も
  - id: c
    label: نفی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: خبرِ ساده آهنگِ پایینی دارد — این جمله بالا تمام شد و か داشت.
  c: نفی با では ありません می‌آید — این جمله پرسشِ か داشت.
feedback:
  f1Fa: آهنگ پایانی بالا + ですか = پرسش.
  f2HintFa: دربارهٔ کیم و شبیه‌بودن به سورا.
  f3ExplainFa: キムさんも ちゅうごくじんですか = پرسش با も.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen` + `listen-final-intonation`
- صوت: —
- Hint (F2): دربارهٔ کیم و شبیه‌بودن به سورا.

## بلوک 5 · `blk-l2-drill-2` — exercise (تمرین)
```yaml blk:blk-l2-drill-2
kind: exercise
id: blk-l2-drill-2
exerciseIds:
  - ex-fm01-l2-who-1
  - ex-fm01-l2-mp-1
```

### سؤال `ex-fm01-l2-who-1` — speaker-identify (چه کسی گفت (صوت)) · d۲ · practice
```yaml ex:ex-fm01-l2-who-1
op: keep
id: ex-fm01-l2-who-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - voc-kankokujin
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: 'گوش بده: این ردِّ مؤدبانه را چه کسی می‌گوید؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l10
options:
  - id: a
    label: سورا
  - id: b
    label: یامادا
  - id: c
    label: کیم
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: یامادا همان کسی است که فرضِ غلط را ساخت — اصلاح از او نیست.
  c: کیم خودش تازه رسیده و در پایان می‌آید — این اصلاح از کسی دیگر است.
feedback:
  f1Fa: کسی که همکلاسی‌اش را معرفی می‌کند.
  f2HintFa: این رد دربارهٔ کیم است — پس خودِ کیم نیست.
  f3ExplainFa: سورا فرض یامادا را اصلاح می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `voc-kankokujin` · `gr-dewa-arimasen`
- صوت: —
- Hint (F2): این رد دربارهٔ کیم است — پس خودِ کیم نیست.

### سؤال `ex-fm01-l2-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l2-mp-1
op: keep
id: ex-fm01-l2-mp-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-nasal-mora
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: 'گوش بده: کدام ملیت را شنیدی؟ (تفاوت ん خیشومی)'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: かここじん
  - id: b
    label: かんこくじん (کره‌ای)
  - id: c
    label: かんこじん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: かここじん مورای خیشومی ん را جا انداخته — «کاکوجین» باقی می‌ماند.
  c: かんこじん مورای く را جا انداخته — شنیده‌شده کامل بود.
feedback:
  f1Fa: شنیده‌شده شش مورا داشت — مورای خیشومی وسطش کامل ادا شد.
  f2HintFa: یک مورای خیشومی در میانه هست.
  f3ExplainFa: かんこくじん = kankokujin — بدون ん واژهٔ دیگری می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-kankokujin` + `listen-nasal-mora`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): یک مورای خیشومی در میانه هست.
