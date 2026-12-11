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
titleFa: تمرین تمایزها (اختیاری)
objectiveFa: 'چند جفتِ شبیه‌به‌هم را از هم جدا کنی: ですか/ですね، は/も، و صداهای کشیده.'
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 325
  cumulativeCount: 288
---

# ایستگاه ۲۲ — تمرین تمایزها (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۳′
- هدف: چند جفتِ شبیه‌به‌هم را از هم جدا کنی: ですか/ですね، は/も، و صداهای کشیده.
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
promptFa: کدام پایان برای جملهٔ «پس شما سورا-سان هستید» مناسب است؟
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
  a: «ですか» سؤال مستقیم می‌سازد.
  b: «です» خبر ساده است؛ اینجا تأیید می‌خواهیم.
feedback:
  f1Fa: گوینده برداشت خود را از نامی که شنیده، مودبانه تأیید می‌کند.
  f2HintFa: در اینجا سؤال مستقیم پرسیده نمی‌شود؛ برداشت گوینده تأیید می‌شود.
  f3ExplainFa: «ソラさんですね» یعنی «پس شما سورا-سان هستید».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa` + `gr-desu-identity`
- صوت: —
- Hint (F2): در اینجا سؤال مستقیم پرسیده نمی‌شود؛ برداشت گوینده تأیید می‌شود.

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
promptFa: 'جای خالی را کامل کن: «کیم هم چینی است؟»'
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
  c: «ね» نشانهٔ تأیید/هم‌دلی است و بعد از «です» می‌آید، نه به‌جای «は/も» در جایگاه موضوع جمله.
  a: با «は» فقط دربارهٔ کیم به‌تنهایی پرسیده می‌شد؛ معنی «هم» را «も» می‌رساند.
feedback:
  f1Fa: این سؤال معنی «هم» دارد.
  f2HintFa: یامادا دارد ملیت کیم را با ملیت سورا مقایسه می‌کند.
  f3ExplainFa: پاسخ درست «も» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-mo` + `gr-desu-identity`
- صوت: —
- Hint (F2): یامادا دارد ملیت کیم را با ملیت سورا مقایسه می‌کند.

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
promptFa: به واژه گوش بده و شکل درستِ آن را انتخاب کن.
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
  c: «せんせえ» کششِ پایانی را با «え+え» می‌نویسد؛ املای درستِ این واژه «え+い» است — همان せんせい.
  a: صدای آخر کوتاه است — «せんせ» ناقص است؛ آخرین واکه جا افتاده.
feedback:
  f1Fa: به کشیدگی آخر واژه توجه کن.
  f2HintFa: 'واژهٔ درست ۴ مورا دارد: せ・ん・せ・い.'
  f3ExplainFa: شکل درست «せんせい» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واژهٔ درست ۴ مورا دارد: せ・ん・せ・い.
