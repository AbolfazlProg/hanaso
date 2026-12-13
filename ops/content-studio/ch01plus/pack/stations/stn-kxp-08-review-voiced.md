---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-08-review-voiced
  type: practice
  order: 8
  core: true
  prerequisites:
    - stn-kxp-07-hira-pa
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts: null
  estMinutes: 8
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: مرور — واک‌دارهای هیراگانا
objectiveFa: جفت‌های پایه/واک‌دار را در شنیدن و خواندن واژه‌های تازه تمایز می‌دهی
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 213
  cumulativeCount: 152
---

# ایستگاه ۸ — مرور — واک‌دارهای هیراگانا

- نوع: `practice` · هسته: بله · زمان: ~۸′
- هدف: جفت‌های پایه/واک‌دار را در شنیدن و خواندن واژه‌های تازه تمایز می‌دهی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-07-hira-pa`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-08-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-08-scene
kind: scene
id: blk-stn-kxp-08-scene
titleFa: مرور واک‌دارها
bodyFa: 'حالا هر چهار ردیفِ واک‌دارِ هیراگانا (が..ぼ) و پ‌دارهای ぱ را بلدی. این مرور فقط یک کار دارد: جفت‌های «پایه در برابر نشانه‌دار» را در شنیدن و خواندن واژهٔ واقعی از هم جدا کنی — این ظریف‌ترین نقطهٔ خطایِ خواندن برای فارسی‌زبان‌هاست.'
```

## بلوک 2 · `blk-stn-kxp-08-disc` — exercise (تمرین)
```yaml blk:blk-stn-kxp-08-disc
kind: exercise
id: blk-stn-kxp-08-disc
exerciseIds:
  - ex-kxp-08-disc-1
  - ex-kxp-08-disc-2
  - ex-kxp-08-disc-3
  - ex-kxp-08-disc-4
  - ex-kxp-08-disc-5
```

### سؤال `ex-kxp-08-disc-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-1
op: keep
id: ex-kxp-08-disc-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ga
assessesConcepts:
  - hira-ga
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: が
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کا»
  - id: b
    label: «گا»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «が» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «が» با خوانش «گا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ga`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-08-disc-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-2
op: keep
id: ex-kxp-08-disc-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-za
assessesConcepts:
  - hira-za
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ざ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سا»
  - id: b
    label: «کی»
  - id: c
    label: «زا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سا» صدای کانای دیگری است.
  b: «کی» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ざ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ざ» با خوانش «زا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-za`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-08-disc-3` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-3
op: keep
id: ex-kxp-08-disc-3
type: kana-recognition
targetSkill: vocab
targetConcept: hira-da
assessesConcepts:
  - hira-da
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: だ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «دا»
  - id: b
    label: «تا»
  - id: c
    label: «آ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «تا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «だ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «だ» با خوانش «دا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-da`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-08-disc-4` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-4
op: keep
id: ex-kxp-08-disc-4
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ba
assessesConcepts:
  - hira-ba
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ば
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ها»
  - id: b
    label: «با»
  - id: c
    label: «بُ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ها» صدای کانای دیگری است.
  c: «بُ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ば» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ば» با خوانش «با» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ba`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-08-disc-5` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-5
op: keep
id: ex-kxp-08-disc-5
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぱ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ها»
  - id: b
    label: «بُ»
  - id: c
    label: «پا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ها» صدای کانای دیگری است.
  b: «بُ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ぱ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ぱ» با خوانش «پا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-pa`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 3 · `blk-stn-kxp-08-review-voiced-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-08-review-voiced-routed-1
kind: exercise
id: blk-stn-kxp-08-review-voiced-routed-1
exerciseIds:
  - ex-kana-h15-asm-2
  - ex-kana-h15-clo-1
  - ex-kana-h15-lis-1
  - ex-kana-h15-lis-2
  - ex-kana-p1-lis-ga
```

### سؤال `ex-kana-h15-asm-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h15-asm-2
op: keep
id: ex-kana-h15-asm-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «مداد»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: えんびつ
  - id: b
    label: えんぴつ
  - id: c
    label: えんひつ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「び» با ゛ (ب) — مداد با ゜ نوشته می‌شود.
  c: 「ひ» بدون علامت = «هِ» — واژه نیست.
production: null
feedback:
  f1Fa: 'سه حالتِ ردیف は: هـ / ب / پ.'
  f2HintFa: علامتِ «پ» کدام است؟
  f3ExplainFa: 「えんぴつ» = مداد — ぴ = ひ+゜.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): علامتِ «پ» کدام است؟

### سؤال `ex-kana-h15-clo-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-kana-h15-clo-1
op: keep
id: ex-kana-h15-clo-1
type: cloze
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: واژهٔ «پیاده‌روی» را کامل کن — کدام گلیف جای خالی است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぽ
  - id: b
    label: ぼ
  - id: c
    label: ほ
correctOptionId: a
clozeTokens:
  - さ
  - ん
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぼ» با ゛ (دو خط) = «ب» — این واژه «پ» می‌خواهد.
  c: 「ほ» بی‌علامت = «هـ» — دایره ゜ لازم است.
production: null
feedback:
  f1Fa: صدای آخر این واژه «پ» است.
  f2HintFa: دایره ゜ = پ.
  f3ExplainFa: 「さんぽ」 = さ+ん+ぽ — ぽ = ほ+゜ (دایره).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): دایره ゜ = پ.

### سؤال `ex-kana-h15-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h15-lis-1
op: keep
id: ex-kana-h15-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: さんぽ
promptJaReading: سامپو
audio: null
audioLineRef: null
options:
  - id: a
    label: さんぼ
  - id: b
    label: さんぽ
  - id: c
    label: さんほ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این «ب» بود (゛). واژهٔ شنیده‌شده «پ» است (゜).
  c: 'بدون ゜: «سان-هُ»؛ واژهٔ شنیده‌شده «پ» است.'
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

### سؤال `ex-kana-h15-lis-2` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h15-lis-2
op: keep
id: ex-kana-h15-lis-2
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: えんぴつ
promptJaReading: اِمپیتسو
audio: null
audioLineRef: null
options:
  - id: a
    label: えんびつ
  - id: b
    label: えんぴつ
  - id: c
    label: えんひつ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「び» با ゛ است؛ واژهٔ شنیده‌شده ゜ دارد.
  c: 'بدون ゜: «اِن-هی»؛ واژهٔ شنیده‌شده «پی» است.'
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

### سؤال `ex-kana-p1-lis-ga` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-p1-lis-ga
op: keep
id: ex-kana-p1-lis-ga
type: kana-listening
targetSkill: vocab
targetConcept: hira-ka
assessesConcepts:
  - hira-ka
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: が
  - id: b
    label: か
  - id: c
    label: ざ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「か」 بی‌علامت است و «کا» خوانده می‌شود — شنیده‌شده «گا» بود.
  c: 「ざ» داکوتنِ ردیف «س» است («زا») — شنیده‌شده «گا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «گا» بود — دوباره پخش کن؛ واک‌دار است یا بی‌واک؟
  f2HintFa: صدا واک‌دار («گ») بود و از ردیف «ک» — گزینهٔ «ざ» را حذف کن.
  f3ExplainFa: 「が」 = か + ゛ با خوانش «گا» — پخشش کن و نشانِ ゛ را ببین.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-step-gakusei
```
- هدف: `hira-ka`
- صوت: —
- Hint (F2): صدا واک‌دار («گ») بود و از ردیف «ک» — گزینهٔ «ざ» را حذف کن.

## بلوک 4 · `blk-stn-kxp-08-review-voiced-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-08-review-voiced-routed-2
kind: exercise
id: blk-stn-kxp-08-review-voiced-routed-2
exerciseIds:
  - ex-kana-p1-rec-go
  - ex-kana-p2-lis-da
  - ex-kana-p4-lis-pa
```

### سؤال `ex-kana-p1-rec-go` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲ · practice
```yaml ex:ex-kana-p1-rec-go
op: keep
id: ex-kana-p1-rec-go
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ka
assessesConcepts:
  - hira-ko
lineRef: null
difficulty: 2
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ご
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گو»
  - id: b
    label: «کو»
  - id: c
    label: «زو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「こ» بی‌علامت «کُ» است — ゛ آن را «گو» کرده.
  c: 「ぞ» داکوتنِ ردیف «س» است؛ こ از ردیف «ک».
production: null
feedback:
  f1Fa: نشان ゛ را ببین — واک‌دار می‌کند یا چیز دیگری؟
  f2HintFa: این こ با ゛ است — گزینهٔ «کو» را حذف کن؛ آن بی‌علامت است.
  f3ExplainFa: ご = こ + ゛ = «گو» — واک‌دارشدهٔ «کُ».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-step-gakusei
```
- هدف: `hira-ka` + `hira-ko`
- صوت: —
- Hint (F2): این こ با ゛ است — گزینهٔ «کو» را حذف کن؛ آن بی‌علامت است.

### سؤال `ex-kana-p2-lis-da` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-p2-lis-da
op: keep
id: ex-kana-p2-lis-da
type: kana-listening
targetSkill: vocab
targetConcept: hira-ta
assessesConcepts:
  - hira-ta
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: だ
  - id: b
    label: た
  - id: c
    label: ざ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「た» بی‌علامت است و «تا» خوانده می‌شود — شنیده‌شده «دا» بود.
  c: 「ざ» داکوتنِ ردیف «س» است — شنیده‌شده «دا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «دا» بود — واک‌دار است یا بی‌واک؟
  f2HintFa: صدا واک‌دار و از ردیف «ت» بود — گزینهٔ 「ざ」 را حذف کن.
  f3ExplainFa: 「だ» = た + ゛ با خوانش «دا» — پخشش کن و نشان ゛ را ببین.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ta`
- صوت: —
- Hint (F2): صدا واک‌دار و از ردیف «ت» بود — گزینهٔ 「ざ」 را حذف کن.

### سؤال `ex-kana-p4-lis-pa` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۳ · practice
```yaml ex:ex-kana-p4-lis-pa
op: keep
id: ex-kana-p4-lis-pa
type: kana-listening
targetSkill: vocab
targetConcept: hira-ha
assessesConcepts:
  - hira-ha
lineRef: null
difficulty: 3
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぱ
  - id: b
    label: ば
  - id: c
    label: は
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ば» با ゛ «با» است — شنیده‌شده «پا» بود.
  c: 「は» بی‌علامت «ها» است — شنیده‌شده «پا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «پا» بود — دوباره پخش کن.
  f2HintFa: صدا با «پ» شروع می‌شود — گزینهٔ 「は」 را حذف کن؛ آن «ها» است.
  f3ExplainFa: 「ぱ」 = は + ゜ با خوانش «پا» — دایره ゜ = پ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-step-sanpo
```
- هدف: `hira-ha`
- صوت: —
- Hint (F2): صدا با «پ» شروع می‌شود — گزینهٔ 「は」 را حذف کن؛ آن «ها» است.

## بلوک 5 · `blk-stn-kxp-08-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-08-wrapup
kind: wrap-up
id: blk-stn-kxp-08-wrapup
titleFa: جمع‌بندی واک‌دارها
itemsFa:
  - دو خطِ ゛ و یک دایرهٔ ゜ تنها تفاوت‌های دیداری‌اند — صدای پایه را واک‌دار یا پ‌دار می‌کنند.
  - در خواندن، اشتباه گرفتن か/が یا は/ば معنی واژه را عوض می‌کند؛ قبل از خواندن، نگاهِ اول به نشانه‌های بالای کانا باشد.
```
