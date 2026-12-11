---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-opt-drill
  type: review
  order: 22
  core: false
  prerequisites:
    - stn-fm01-17-practice
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
    - s-first-meeting-01-l9
  objectiveCode: identity-question
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: دریل تمایزی (اختیاری)
objectiveFa: 'جفت‌های مرگبار فصل را جدا کن: ですか/ですね · は/も · صداهای کشیده'
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 325
  cumulativeCount: 288
---

# ایستگاه ۲۲ — دریل تمایزی (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۳′
- هدف: جفت‌های مرگبار فصل را جدا کن: ですか/ですね · は/も · صداهای کشیده
- پیش‌نیازها (محافظت‌شده): `stn-fm01-17-practice`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-or2-drill` — exercise (تمرین)
```yaml blk:blk-or2-drill
kind: exercise
id: blk-or2-drill
exerciseIds:
  - ex-fm01-or2-cloze-1
  - ex-fm01-or2-cloze-2
  - ex-fm01-or2-mp-1
```

### سؤال `ex-fm01-or2-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-or2-cloze-1
op: keep
id: ex-fm01-or2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
  - gr-desu-identity
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: 'تمایز: تأیید (خط ۵، جملهٔ اول) با چه چیزی تمام می‌شود؟'
promptJa: ソラさん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですか
  - id: b
    label: です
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
  a: پرسش می‌سازد — این‌جا تأیید می‌خواهی.
  b: خبر ساده است — یامادا شنیده‌اش را تأیید می‌کند.
feedback:
  f1Fa: یامادا شنیده‌اش را تأیید می‌کند — پایان‌بندیِ تأیید.
  f2HintFa: «پس سورا هستید…»
  f3ExplainFa: ソラさんですね — تأییدِ شنیده‌ها.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa` + `gr-desu-identity`
- صوت: —
- Hint (F2): «پس سورا هستید…»

### سؤال `ex-fm01-or2-cloze-2` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-or2-cloze-2
op: keep
id: ex-fm01-or2-cloze-2
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
  - gr-desu-identity
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: 'تمایز は/も: «کیم هم (مثل سورا) چینی است؟»'
promptJa: キムさん___ ちゅうごくじんですか。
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
  - キムさん
  - null
  - ちゅうごくじんですか
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: は فقط موضوع را علامت می‌زند — «هم» نمی‌دهد.
  c: ね تأکید است.
feedback:
  f1Fa: معنی «هم» با も ساخته می‌شود.
  f2HintFa: مثل سورا بودن → も.
  f3ExplainFa: キムさんも ちゅうごくじんですか.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-mo` + `gr-desu-identity`
- صوت: —
- Hint (F2): مثل سورا بودن → も.

### سؤال `ex-fm01-or2-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-or2-mp-1
op: keep
id: ex-fm01-or2-mp-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-sensee
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l8
difficulty: 3
promptFa: 'دریل تمایزی: کدام؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-sensee
audioLineRef: null
options:
  - id: a
    label: せんせ
  - id: b
    label: せんせい
  - id: c
    label: せんせえ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: مورای آخر («ای») جا افتاده — «سِنسِ» واژهٔ ژاپنی نیست.
  c: کشش با «اِ» نوشته شد (せんせえ)؛ در این واژه کشش با «ی» نوشته می‌شود (え+い).
feedback:
  f1Fa: واکهٔ پایانی بلند بود — شنیده‌شده چهار مورا داشت.
  f2HintFa: せ+ん+せ+い — چهار مورا.
  f3ExplainFa: せんせい = sensee = استاد.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): せ+ん+せ+い — چهار مورا.
