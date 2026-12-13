---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-01-readiness
  type: practice
  order: 1
  core: true
  prerequisites: []
  lineRefs: []
  objectiveCode: kana-plus-readiness
  teachesConcepts:
    - hira-a
    - hira-i
    - hira-u
    - hira-e
    - hira-o
    - hira-ka
    - hira-ki
    - hira-ku
    - hira-ke
    - hira-ko
    - hira-sa
    - hira-shi
    - hira-su
    - hira-se
    - hira-so
    - hira-ta
    - hira-chi
    - hira-tsu
    - hira-te
    - hira-to
    - hira-na
    - hira-ni
    - hira-nu
    - hira-ne
    - hira-no
    - hira-ha
    - hira-hi
    - hira-fu
    - hira-he
    - hira-ho
    - hira-ma
    - hira-mi
    - hira-mu
    - hira-me
    - hira-mo
    - hira-ya
    - hira-yu
    - hira-yo
    - hira-ra
    - hira-ri
    - hira-ru
    - hira-re
    - hira-ro
    - hira-wa
    - hira-wo
    - hira-n
    - kata-a
    - kata-i
    - kata-u
    - kata-e
    - kata-o
    - kata-ka
    - kata-ki
    - kata-ku
    - kata-ke
    - kata-ko
    - kata-sa
    - kata-shi
    - kata-su
    - kata-se
    - kata-so
    - kata-ta
    - kata-chi
    - kata-tsu
    - kata-te
    - kata-to
    - kata-na
    - kata-ni
    - kata-nu
    - kata-ne
    - kata-no
    - kata-ha
    - kata-hi
    - kata-fu
    - kata-he
    - kata-ho
    - kata-ma
    - kata-mi
    - kata-mu
    - kata-me
    - kata-mo
    - kata-ya
    - kata-yu
    - kata-yo
    - kata-ra
    - kata-ri
    - kata-ru
    - kata-re
    - kata-ro
    - kata-wa
    - kata-wo
    - kata-n
    - kana-orientation
    - kana-realworld-reading
    - kana-sokuon
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: سنجش آمادگی — بانک پایه
objectiveFa: با نمونه‌گیری از ۹۲ گلیف پایه، جای خالی‌هایت را پیدا می‌کنی
knowledge:
  taughtHere:
    - kana-plus-readiness
  cumulativeBeforeCount: 152
  cumulativeCount: 153
---

# ایستگاه ۱ — سنجش آمادگی — بانک پایه

- نوع: `practice` · هسته: بله · زمان: ~۹′
- هدف: با نمونه‌گیری از ۹۲ گلیف پایه، جای خالی‌هایت را پیدا می‌کنی
- پیش‌نیازها (محافظت‌شده): —
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kana-plus-readiness`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-01-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-01-scene
kind: scene
id: blk-stn-kxp-01-scene
titleFa: سنجش آمادگی — بانک پایه
bodyFa: 'پیش از شروعِ بسطِ کانا، یک سنجش کوتاه از بانک پایه: ده نشانه را از روی شکل می‌خوانی، پنج نشانه را از حافظه می‌نویسی و چهار صدا را می‌شناسی. این ایستگاه نمرهٔ قبولی ندارد؛ فقط نقشهٔ خالی‌هایت را نشان می‌دهد — هر جا گیر کردی، همان‌جا در فصل ۰۱ دوباره مرورش کن.'
```

## بلوک 2 · `blk-stn-kxp-01-rec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-01-rec
kind: exercise
id: blk-stn-kxp-01-rec
exerciseIds:
  - ex-kxp-01-rec-1
  - ex-kxp-01-rec-2
  - ex-kxp-01-rec-3
  - ex-kxp-01-rec-4
  - ex-kxp-01-rec-5
  - ex-kxp-01-rec-6
  - ex-kxp-01-rec-7
  - ex-kxp-01-rec-8
  - ex-kxp-01-rec-9
  - ex-kxp-01-rec-10
```

### سؤال `ex-kxp-01-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-1
op: keep
id: ex-kxp-01-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-a
assessesConcepts:
  - hira-a
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: あ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «آ»
  - id: b
    label: «اُ»
  - id: c
    label: «ای»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «اُ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «あ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «あ» با خوانش «آ» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-a`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-2
op: keep
id: ex-kxp-01-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ki
assessesConcepts:
  - hira-ki
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: き
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سا»
  - id: b
    label: «کی»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «き» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «き» با خوانش «کی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ki`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-3` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-3
op: keep
id: ex-kxp-01-rec-3
type: kana-recognition
targetSkill: vocab
targetConcept: hira-tsu
assessesConcepts:
  - hira-tsu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: つ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شی»
  - id: b
    label: «آ»
  - id: c
    label: «تسو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شی» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «つ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «つ» با خوانش «تسو» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-tsu`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-4` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-4
op: keep
id: ex-kxp-01-rec-4
type: kana-recognition
targetSkill: vocab
targetConcept: hira-n
assessesConcepts:
  - hira-n
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ن»
  - id: b
    label: «آ»
  - id: c
    label: «ای»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «آ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ん» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ん» با خوانش «ن» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-n`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-5` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-5
op: keep
id: ex-kxp-01-rec-5
type: kana-recognition
targetSkill: vocab
targetConcept: hira-fu
assessesConcepts:
  - hira-fu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ふ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «آ»
  - id: b
    label: «فو»
  - id: c
    label: «ای»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «آ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ふ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ふ» با خوانش «فو» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-fu`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-6` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-6
op: keep
id: ex-kxp-01-rec-6
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ra
assessesConcepts:
  - hira-ra
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ら
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «او»
  - id: b
    label: «آ»
  - id: c
    label: «را»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «او» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ら» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ら» با خوانش «را» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ra`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-7` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-7
op: keep
id: ex-kxp-01-rec-7
type: kana-recognition
targetSkill: vocab
targetConcept: kata-u
assessesConcepts:
  - kata-u
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ウ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «او»
  - id: b
    label: «آ»
  - id: c
    label: «ای»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «آ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ウ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ウ» با خوانش «او» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-u`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-8` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-8
op: keep
id: ex-kxp-01-rec-8
type: kana-recognition
targetSkill: vocab
targetConcept: kata-shi
assessesConcepts:
  - kata-shi
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: シ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «تسو»
  - id: b
    label: «شی»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «تسو» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «シ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «シ» با خوانش «شی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-shi`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-9` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-9
op: keep
id: ex-kxp-01-rec-9
type: kana-recognition
targetSkill: vocab
targetConcept: kata-n
assessesConcepts:
  - kata-n
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ン
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سُ»
  - id: b
    label: «آ»
  - id: c
    label: «ن»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سُ» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ン» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ン» با خوانش «ن» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-n`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-10` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-10
op: keep
id: ex-kxp-01-rec-10
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ma
assessesConcepts:
  - kata-ma
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: マ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ما»
  - id: b
    label: «آ»
  - id: c
    label: «ای»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «آ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «マ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «マ» با خوانش «ما» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-ma`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 3 · `blk-stn-kxp-01-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-01-rcl
kind: exercise
id: blk-stn-kxp-01-rcl
exerciseIds:
  - ex-kxp-01-rcl-1
  - ex-kxp-01-rcl-2
  - ex-kxp-01-rcl-3
  - ex-kxp-01-rcl-4
  - ex-kxp-01-rcl-5
```

### سؤال `ex-kxp-01-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-1
op: keep
id: ex-kxp-01-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-ka
assessesConcepts:
  - hira-ka
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «کا» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: あ
  - id: b
    label: か
  - id: c
    label: い
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این شکل «آ» است — «کا» را جست‌وجو کن.
  c: این شکل «ای» است — «کا» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «کا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «کا» در نوشتار شبیه «か» است.
  f3ExplainFa: کانای «か» با خوانش «کا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ka`
- صوت: —
- Hint (F2): کانای «کا» در نوشتار شبیه «か» است.

### سؤال `ex-kxp-01-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-2
op: keep
id: ex-kxp-01-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-me
assessesConcepts:
  - hira-me
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «مه» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぬ
  - id: b
    label: あ
  - id: c
    label: め
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این شکل «نو» است — «مه» را جست‌وجو کن.
  b: این شکل «آ» است — «مه» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «مه» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «مه» در نوشتار شبیه «め» است.
  f3ExplainFa: کانای «め» با خوانش «مه» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-me`
- صوت: —
- Hint (F2): کانای «مه» در نوشتار شبیه «め» است.

### سؤال `ex-kxp-01-rcl-3` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-3
op: keep
id: ex-kxp-01-rcl-3
type: kana-recall
targetSkill: vocab
targetConcept: hira-wa
assessesConcepts:
  - hira-wa
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «وا» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: わ
  - id: b
    label: ね
  - id: c
    label: れ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این شکل «نه» است — «وا» را جست‌وجو کن.
  c: این شکل «ره» است — «وا» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «وا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «وا» در نوشتار شبیه «わ» است.
  f3ExplainFa: کانای «わ» با خوانش «وا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-wa`
- صوت: —
- Hint (F2): کانای «وا» در نوشتار شبیه «わ» است.

### سؤال `ex-kxp-01-rcl-4` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-4
op: keep
id: ex-kxp-01-rcl-4
type: kana-recall
targetSkill: vocab
targetConcept: kata-ki
assessesConcepts:
  - kata-ki
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «کی» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ア
  - id: b
    label: キ
  - id: c
    label: イ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این شکل «آ» است — «کی» را جست‌وجو کن.
  c: این شکل «ای» است — «کی» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «کی» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «کی» در نوشتار شبیه «キ» است.
  f3ExplainFa: کانای «キ» با خوانش «کی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-ki`
- صوت: —
- Hint (F2): کانای «کی» در نوشتار شبیه «キ» است.

### سؤال `ex-kxp-01-rcl-5` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-5
op: keep
id: ex-kxp-01-rcl-5
type: kana-recall
targetSkill: vocab
targetConcept: kata-ru
assessesConcepts:
  - kata-ru
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «رو» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ア
  - id: b
    label: イ
  - id: c
    label: ル
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این شکل «آ» است — «رو» را جست‌وجو کن.
  b: این شکل «ای» است — «رو» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «رو» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «رو» در نوشتار شبیه «ル» است.
  f3ExplainFa: کانای «ル» با خوانش «رو» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-ru`
- صوت: —
- Hint (F2): کانای «رو» در نوشتار شبیه «ル» است.

## بلوک 4 · `blk-stn-kxp-01-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-01-lis
kind: exercise
id: blk-stn-kxp-01-lis
exerciseIds:
  - ex-kxp-01-lis-1
  - ex-kxp-01-lis-2
  - ex-kxp-01-lis-3
  - ex-kxp-01-lis-4
```

### سؤال `ex-kxp-01-lis-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-01-lis-1
op: keep
id: ex-kxp-01-lis-1
type: kana-listening
targetSkill: vocab
targetConcept: hira-so
assessesConcepts:
  - hira-so
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: hira-a
  - id: b
    label: hira-i
  - id: c
    label: そ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «hira-a» صدای کانای دیگری است — شنیده‌شده «سُ» بود.
  b: «hira-i» صدای کانای دیگری است — شنیده‌شده «سُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سُ» را جست‌وجو کن.
  f3ExplainFa: «そ» با خوانش «سُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-so`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سُ» را جست‌وجو کن.

### سؤال `ex-kxp-01-lis-2` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-01-lis-2
op: keep
id: ex-kxp-01-lis-2
type: kana-listening
targetSkill: vocab
targetConcept: hira-no
assessesConcepts:
  - hira-no
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: の
  - id: b
    label: hira-a
  - id: c
    label: hira-i
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «hira-a» صدای کانای دیگری است — شنیده‌شده «نُ» بود.
  c: «hira-i» صدای کانای دیگری است — شنیده‌شده «نُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «نُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نُ» را جست‌وجو کن.
  f3ExplainFa: «の» با خوانش «نُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-no`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نُ» را جست‌وجو کن.

### سؤال `ex-kxp-01-lis-3` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-01-lis-3
op: keep
id: ex-kxp-01-lis-3
type: kana-listening
targetSkill: vocab
targetConcept: kata-se
assessesConcepts:
  - kata-se
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: kata-a
  - id: b
    label: セ
  - id: c
    label: kata-i
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «kata-a» صدای کانای دیگری است — شنیده‌شده «سه» بود.
  c: «kata-i» صدای کانای دیگری است — شنیده‌شده «سه» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سه» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سه» را جست‌وجو کن.
  f3ExplainFa: «セ» با خوانش «سه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-se`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سه» را جست‌وجو کن.

### سؤال `ex-kxp-01-lis-4` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-01-lis-4
op: keep
id: ex-kxp-01-lis-4
type: kana-listening
targetSkill: vocab
targetConcept: kata-o
assessesConcepts:
  - kata-o
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: kata-a
  - id: b
    label: kata-i
  - id: c
    label: オ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «kata-a» صدای کانای دیگری است — شنیده‌شده «اُ» بود.
  b: «kata-i» صدای کانای دیگری است — شنیده‌شده «اُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.
  f3ExplainFa: «オ» با خوانش «اُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-o`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.

## بلوک 5 · `blk-stn-kxp-01-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-01-wrapup
kind: wrap-up
id: blk-stn-kxp-01-wrapup
titleFa: جمع‌بندی آمادگی
itemsFa:
  - اگر در همین نمونهٔ کوچک جایی گیر کردی، جای خالی‌ات را پیدا کرده‌ای — همان ردیف را در فصل ۰۱ دوباره مرور کن.
  - از این‌جا به بعد همهٔ درس‌ها روی همین بانک پایه ساخته می‌شوند؛ تسلطِ همین ۹۲ نشانه، کلِ مسیر را سبک می‌کند.
```
