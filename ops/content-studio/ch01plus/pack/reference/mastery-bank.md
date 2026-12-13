---
schemaVersion: 1
doc: reference-mastery-bank
chapter: kana-expansion-01
---

# بانک تسلط فصل — دروازهٔ فهم (M1..M5) — محافظت‌شده در ساختار، بازنویسی‌پذیر در محتوا

> این ۱۰ سؤال بانک دروازهٔ فصل‌اند (صفحهٔ سنجش پایانی — هرگز ایستگاه گام نیستند، DD-048). وزن‌ها و نقشهٔ ضعف محافظت‌شده‌اند؛ متن/گزینه/بازخورد قابل بازطراحی با همان قواعد بسته.

- وزن سنجه‌ها: {"M1":0.3,"M2":0.25,"M3":0.2,"M4":0.15,"M5":0.1}
- نقشهٔ بازگشت ضعف: {"M1":["stn-kxp-08-review-voiced"],"M2":["stn-kxp-13-review-yoon"],"M3":["stn-kxp-25-reading"],"M4":["stn-kxp-27-rare"],"M5":["stn-kxp-28-drill"]}

## سنجهٔ M1 — 2 سؤال

### سؤال `ex-kxp-m1-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲
```yaml ex:ex-kxp-m1-1
op: keep
id: ex-kxp-m1-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ji
assessesConcepts:
  - kata-ji
lineRef: null
difficulty: 2
promptFa: این کانا چه صدایی دارد؟
promptJa: ジ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «جی»
  - id: b
    label: «شی»
  - id: c
    label: «زو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「シ」 بی‌نشانه است و «شی» می‌دهد — شنیده‌شده واک‌دار بود.
  c: 「ズ» = «زو» است — خوانشِ شنیده‌شده «جی» بود.
production: null
feedback:
  f1Fa: این ジ است — シ با دو خطِ راست‌بالا.
  f2HintFa: シ «شی» (خط‌ها از راست می‌آیند) — ジ «جی» (゛)؛ ツ «تسو» از بالا می‌آید.
  f3ExplainFa: ジ با خوانش «جی» خوانده می‌شود.
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-kxp-m1-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲
```yaml ex:ex-kxp-m1-2
op: keep
id: ex-kxp-m1-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-da
assessesConcepts:
  - hira-da
lineRef: null
difficulty: 2
promptFa: این کانا چه صدایی دارد؟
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
    label: «زا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「た」 بی‌نشانه است و «تا» می‌دهد — شنیده‌شده واک‌دار بود.
  c: 「ざ」 = «زا» است — خوانشِ شنیده‌شده «دا» بود.
production: null
feedback:
  f1Fa: این だ است — た با دو خطِ راست‌بالا.
  f2HintFa: た «تا» — だ «دا»؛ فرق ت/د همان ゛ است.
  f3ExplainFa: だ با خوانش «دا» خوانده می‌شود.
assessmentRole: mastery_M1
referenceBlockId: null
```

## سنجهٔ M2 — 2 سؤال

### سؤال `ex-kxp-m2-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲
```yaml ex:ex-kxp-m2-1
op: keep
id: ex-kxp-m2-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 2
promptFa: کانای «پا» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぱ
  - id: b
    label: は
  - id: c
    label: ば
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این は است — بی‌نشانه یا جدا؛ نشانه/اندازه را ببین.
  c: این ば است — کانای دیگری با خوانشِ دیگر.
production: null
feedback:
  f1Fa: کانای «پا» این نیست — は با یک دایرهٔ کوچکِ راست‌بالا.
  f2HintFa: 'سه‌گانه: は «وا/ها» · ば «با» (゛ دو خط) · ぱ «پا» (゜ دایره).'
  f3ExplainFa: «پا» = ぱ.
assessmentRole: mastery_M2
referenceBlockId: null
```

### سؤال `ex-kxp-m2-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲
```yaml ex:ex-kxp-m2-2
op: keep
id: ex-kxp-m2-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-sho
assessesConcepts:
  - kata-sho
lineRef: null
difficulty: 2
promptFa: کانای «شُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ショ
  - id: b
    label: シヨ
  - id: c
    label: チョ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این シヨ است — بی‌نشانه یا جدا؛ نشانه/اندازه را ببین.
  c: این チョ است — کانای دیگری با خوانشِ دیگر.
production: null
feedback:
  f1Fa: کانای «شُ» این نیست — シ با ョ کوچک.
  f2HintFa: ショ فشرده — シヨ «شی‌یُ» جدا.
  f3ExplainFa: «شُ» = ショ.
assessmentRole: mastery_M2
referenceBlockId: null
```

## سنجهٔ M3 — 2 سؤال

### سؤال `ex-kxp-m3-1` — kana-decode (خوانش واژهٔ کانایی) · d۲
```yaml ex:ex-kxp-m3-1
op: keep
id: ex-kxp-m3-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-full-system
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: دانشجو'
promptJa: がくせい
promptJaReading: گاکوسِی
audio: null
audioLineRef: null
options:
  - id: a
    label: «گاکوسِی»
  - id: b
    label: «کاکوسِی»
  - id: c
    label: «گاکوسِیی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「が」 واک‌دار است («گا») — ゛ را ببین، نه «ک».
  c: い پایانی کشیده نمی‌شود — せ+い = «سِی» کامل.
production: null
feedback:
  f1Fa: «گاکوسِی» — واژه‌ی دانشجو.
  f2HintFa: کانا به کانا بخوان.
  f3ExplainFa: がくせい = «گاکوسِی» (دانشجو).
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-kxp-m3-2` — kana-decode (خوانش واژهٔ کانایی) · d۲
```yaml ex:ex-kxp-m3-2
op: keep
id: ex-kxp-m3-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-full-system
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کمپ'
promptJa: キャンプ
promptJaReading: کیان‌پُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیان‌پُ»
  - id: b
    label: «کی‌یان‌پُ»
  - id: c
    label: «کیان‌هُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「キャ» فشرده است — جدا کردن آن (کی‌یان) غلط املایی این واژه است.
  c: 「パ」 دایرهٔ ゜ دارد («پُ»)، نه «هُ».
production: null
feedback:
  f1Fa: «کیان‌پُ» — واژه‌ی کمپ.
  f2HintFa: کانا به کانا بخوان.
  f3ExplainFa: キャンプ = «کیان‌پُ» (کمپ).
assessmentRole: mastery_M3
referenceBlockId: null
```

## سنجهٔ M4 — 2 سؤال

### سؤال `ex-kxp-m4-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲
```yaml ex:ex-kxp-m4-1
op: keep
id: ex-kxp-m4-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-hyo
assessesConcepts:
  - hira-hyo
  - hira-bi
lineRef: null
difficulty: 2
promptFa: این واژه را با دقت در اندازه‌ها بخوان — کدام خوانش درست است؟
promptJa: びょういん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «بیُوین»
  - id: b
    label: «بی‌یُوین»
  - id: c
    label: «بیوین»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: よ بزرگ جدا است — «بی‌یُوین» آرایشگاه می‌شود، نه بیمارستان.
  c: ょ کششِ یُو دارد — «بیُوین»، نه «بیوین».
production: null
feedback:
  f1Fa: 「びょういん» با ょ کوچک — «بیُوین» (بیمارستان).
  f2HintFa: اندازه در ژاپنی معنا دارد — کانای کوچک را جدی بگیر.
  f3ExplainFa: びょういん = «بیُوین» (بیمارستان)؛ びよういین = «بی‌یُوین» (آرایشگاه).
assessmentRole: mastery_M4
referenceBlockId: null
```

### سؤال `ex-kxp-m4-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲
```yaml ex:ex-kxp-m4-2
op: keep
id: ex-kxp-m4-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 2
promptFa: این کانا چه صدایی دارد؟ (به دایره و دو خط دقت کن)
promptJa: ぱ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پا»
  - id: b
    label: «با»
  - id: c
    label: «ها»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ゛ دو خط است — «با»؛ این دایرهٔ ゜ است.
  c: بی‌نشانه «ها» می‌دهد — این ゜ دارد.
production: null
feedback:
  f1Fa: 「ぱ» دایرهٔ ゜ دارد — «پا».
  f2HintFa: 'سه‌گانه: は «ها» · ば «با» · ぱ «پا».'
  f3ExplainFa: ぱ با خوانش «پا» خوانده می‌شود.
assessmentRole: mastery_M4
referenceBlockId: null
```

## سنجهٔ M5 — 2 سؤال

### سؤال `ex-kxp-m5-1` — kana-decode (خوانش واژهٔ کانایی) · d۲
```yaml ex:ex-kxp-m5-1
op: keep
id: ex-kxp-m5-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-full-system
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: این واژه را بخوان؛ به نشانهٔ کوچک っ دقت کن.
promptJa: ざっし
promptJaReading: زَشّی
audio: null
audioLineRef: null
options:
  - id: a
    label: «زَشّی»
  - id: b
    label: «زَش‌شی»
  - id: c
    label: «زَشّو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در «زاشی» اثرِ っ حذف شده و همخوانِ し تشدید نمی‌شود.
  c: آغاز واژه ざ با صدای «زَ» است، نه «دَ».
production: null
feedback:
  f1Fa: به نشانهٔ کوچک っ نگاه کن؛ آن را مثل یک کانای کامل با واکه نخوان.
  f2HintFa: っ باعث می‌شود همخوانِ آغازِ کانای بعدی دوبرابر/مشدّد شنیده شود.
  f3ExplainFa: ざっし = zasshi، یعنی «مجله». っ یک مورا می‌سازد و همخوانِ آغازِ し را تشدید می‌کند.
assessmentRole: mastery_M5
referenceBlockId: null
```

### سؤال `ex-kxp-m5-2` — kana-decode (خوانش واژهٔ کانایی) · d۲
```yaml ex:ex-kxp-m5-2
op: keep
id: ex-kxp-m5-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-full-system
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: این واژه را بخوان؛ به کشیده‌شدن واکه در پایان دقت کن.
promptJa: きょう
promptJaReading: کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیُو»
  - id: b
    label: «کی‌یُو»
  - id: c
    label: «کیوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「よ» را جدا خواندی — ょ کوچک به کی می‌چسبد؛ یک مورا است.
  c: «کیوو» خوانش きゅう است — ゅ کوچک است، نه よ.
production: null
feedback:
  f1Fa: 'به کانای کوچک بعد از کی نگاه کن: ょ یا ゆ؟'
  f2HintFa: واکهٔ پایانی با «یُ» کشیده می‌شود — کیُ + و.
  f3ExplainFa: きょう = «کیُو» (امروز) — ょ کوچک + う کشیده.
assessmentRole: mastery_M5
referenceBlockId: null
```
