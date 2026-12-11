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
titleFa: گوش دادن ۲ — صدای بینی‌دارِ ん و آهنگ پاسخ مودبانه
objectiveFa: صدای «ん» را درست بشنوی و بفهمی ردّ مودبانه در مکالمه چگونه شنیده می‌شود.
knowledge:
  taughtHere:
    - listen-nasal-mora
  cumulativeBeforeCount: 320
  cumulativeCount: 289
---

# ایستگاه ۱۵ — گوش دادن ۲ — صدای بینی‌دارِ ん و آهنگ پاسخ مودبانه

- نوع: `listen` · هسته: بله · زمان: ~۳′
- هدف: صدای «ん» را درست بشنوی و بفهمی ردّ مودبانه در مکالمه چگونه شنیده می‌شود.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2` · `stn-fm01-14-expression`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `listen-nasal-mora`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l2-task` — listening-task (تکلیف شنیداری)
```yaml blk:blk-l2-task
kind: listening-task
id: blk-l2-task
taskId: listen-2
titleFa: تمرین شنیداری — صدای ん
bodyFa: 'در این ایستگاه روی یک صدای مهم تمرکز می‌کنیم: «ん». این صدا یک مورای کامل است. اگر آن را نشنوی یا حذف کنی، واژه عوض می‌شود.'
```

## بلوک 2 · `blk-l2-nm-rule` — rule-card (کارت قاعده)
```yaml blk:blk-l2-nm-rule
kind: rule-card
id: blk-l2-nm-rule
patternJa: かんこく ↔ かこく
titleFa: «ん» یک صدای کامل است
bodyFa: 'در ژاپنی، «ん» یک مورا (واحد زمانی مستقل در تلفظ) به شمار می‌آید؛ پس نباید آن را حذف کرد یا با صدای کناری یکی گرفت. «かんこく» چهار مورا دارد: か・ん・こ・く. در «かんこくじん» نیز شش مورا می‌شنوی: か・ん・こ・く・じ・ん.'
structureTable:
  headers:
    - صورت معیار
    - صورت ناقص برای مقایسه
    - نکتهٔ شنیداری
  rows:
    - - かんこく — کرهٔ جنوبی (۴ مورا)
      - かこく — ん حذف شده
      - پس از か یک مورا مستقلِ ん می‌آید.
    - - かんこくじん — اهل کرهٔ جنوبی (۶ مورا)
      - かこくじん — مورای ん حذف شده
      - در واژهٔ کامل هم ん را جداگانه می‌شنوی.
listenWords:
  - かんこく
  - かんこくじん
listenNoteFa: صورت‌های معیار را می‌توانی گوش بدهی. شکل‌های ناقص برای مقایسه‌اند و در این تمرین واژهٔ درست نیستند.
persianBridgeFa: 'مثل فارسی: در «فانوس»، «ن» یک صدای کامل است — حذفش کنی «فاوس» بی‌معنا می‌شود؛ «ん» هم یک مورای کامل است. برای شنیدنش، پس از «か» یک واحد زمانیِ کامل گوش بده و بعد «こ» شروع می‌شود.'
```

جدول ساختار (dir=rtl):

| صورت معیار | صورت ناقص برای مقایسه | نکتهٔ شنیداری |
| --- | --- | --- |
| かんこく — کرهٔ جنوبی (۴ مورا) | かこく — ん حذف شده | پس از か یک مورا مستقلِ ん می‌آید. |
| かんこくじん — اهل کرهٔ جنوبی (۶ مورا) | かこくじん — مورای ん حذف شده | در واژهٔ کامل هم ん را جداگانه می‌شنوی. |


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
promptFa: به این بخش از واژه گوش بده. کدام شکل درست را می‌شنوی؟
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
    label: かんこ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در این گزینه صدای بینی‌دارِ «ん» حذف شده است.
  c: در این گزینه بخش پایانیِ «く» حذف شده است.
feedback:
  f1Fa: پس از か، یک صدای بینی‌دارِ مستقل می‌آید؛ آن را حذف نکن.
  f2HintFa: 'این بخش ۴ مورا دارد: か・ん・こ・く.'
  f3ExplainFa: شکل درست «かんこく» است؛ «ん» یک مورا و بخش مستقلی از تلفظ واژه است.
assessmentRole: practice
referenceBlockId: blk-l2-nm-rule
```
- هدف: `voc-kankokujin` + `listen-nasal-mora`
- صوت: صوت مستقل فرمِ かんこく (خانوادهٔ voc-kankokujin)
- Hint (F2): این بخش ۴ مورا دارد: か・ん・こ・く.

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
targetConcept: listen-final-intonation
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: خط ۹ را گوش بده. یامادا چه نوع جمله‌ای گفت؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: خبر ساده (آهنگ پایانی پایین)
  - id: b
    label: پرسش بله/خیر (آهنگ پایانی بالا)
  - id: c
    label: جملهٔ منفی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: خبر ساده با آهنگ پایانی پایین گفته می‌شود؛ این جمله بالا تمام شد و «か» داشت.
  c: جملهٔ منفی در این فصل با «では ありません» ساخته می‌شود؛ این جمله پرسشی بود و «か» داشت.
feedback:
  f1Fa: آهنگ پایانی بالا + «ですか» = پرسش.
  f2HintFa: دربارهٔ کیم و شبیه‌بودن به سورا — با «も».
  f3ExplainFa: «キムさんも ちゅうごくじんですか» = پرسش با «も».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `listen-final-intonation` + `gr-mo`
- صوت: —
- Hint (F2): دربارهٔ کیم و شبیه‌بودن به سورا — با «も».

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
promptFa: خط ۱۰ را گوش بده (یا در مکالمه مرور کن). این ردّ مودبانه را چه کسی می‌گوید؟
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
  b: یامادا حدس را زده بود، نه کسی که آن را اصلاح کند.
  c: کیم موضوع این جمله است، اما گویندهٔ آن نیست.
feedback:
  f1Fa: این جمله یک اصلاح مودبانه دربارهٔ کیم است.
  f2HintFa: این رد دربارهٔ کیم است — کیم خودش تازه رسیده است؛ جواب درست را کسی دیگر می‌دهد.
  f3ExplainFa: 'گوینده سوراست: او می‌گوید کیم چینی نیست و اهل کرهٔ جنوبی است.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `voc-kankokujin` · `gr-dewa-arimasen`
- صوت: —
- Hint (F2): این رد دربارهٔ کیم است — کیم خودش تازه رسیده است؛ جواب درست را کسی دیگر می‌دهد.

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
promptFa: به واژه گوش بده و شکل درستِ آن را انتخاب کن.
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: かこくじん
  - id: b
    label: かんこくじん (اهل کرهٔ جنوبی)
  - id: c
    label: かんこじん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در این گزینه، مورای ん حذف شده است.
  c: در این گزینه، علاوه بر ん، مورای く هم حذف شده است.
feedback:
  f1Fa: به «ん» و «く» در میانهٔ واژه دقت کن.
  f2HintFa: '«かんこくじん» شش مورا دارد: か・ん・こ・く・じ・ん.'
  f3ExplainFa: شکل درست «かんこくじん» است؛ یعنی «اهل کرهٔ جنوبی».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-kankokujin` + `listen-nasal-mora`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): «かんこくじん» شش مورا دارد: か・ん・こ・く・じ・ん.
