---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-09-yoon-ks
  type: kana
  order: 9
  core: true
  prerequisites:
    - stn-kxp-08-review-voiced
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hy1-row
    - kana-yoon
  estMinutes: 15
  estLoad: heavy
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-kya
    - kn-rec-hira-kyu
    - kn-rec-hira-kyo
    - kn-rec-hira-sha
    - kn-rec-hira-shu
    - kn-rec-hira-sho
titleFa: یُوئون ۱ — きゃ و しゃ
objectiveFa: 'قاعدهٔ کانای کوچک ゃゅょ و بسته‌های きゃ/しゃ را می‌خوانی: یک مورا، نه دو'
knowledge:
  taughtHere:
    - glyph-ゃ
    - glyph-ゅ
    - glyph-ょ
    - hira-kya
    - hira-kyo
    - hira-kyu
    - hira-sha
    - hira-sho
    - hira-shu
    - hy1-row
    - kana-yoon
    - mark-yoon-small
  cumulativeBeforeCount: 213
  cumulativeCount: 164
---

# ایستگاه ۹ — یُوئون ۱ — きゃ و しゃ

- نوع: `kana` · هسته: بله · زمان: ~۱۵′
- هدف: قاعدهٔ کانای کوچک ゃゅょ و بسته‌های きゃ/しゃ را می‌خوانی: یک مورا، نه دو
- پیش‌نیازها (محافظت‌شده): `stn-kxp-08-review-voiced`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ゃ` · `glyph-ゅ` · `glyph-ょ` · `hira-kya` · `hira-kyo` · `hira-kyu` · `hira-sha` · `hira-sho` · `hira-shu` · `hy1-row` · `kana-yoon` · `mark-yoon-small`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-09-yoon-ks-warmup` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-warmup
kind: exercise
id: blk-stn-kxp-09-yoon-ks-warmup
exerciseIds:
  - ex-kana-h6-warm-1
  - ex-kana-h6-warm-2
  - ex-kana-h6-warm-3
```

### سؤال `ex-kana-h6-warm-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h6-warm-1
op: keep
id: ex-kana-h6-warm-1
type: kana-listening
targetSkill: vocab
targetConcept: hira-sa
assessesConcepts:
  - hira-sa
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: き
  - id: b
    label: さ
  - id: c
    label: す
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «き» صدای «کی» است — شنیده‌شده «سا» بود.
  c: «す» صدای «سو» است — شنیده‌شده «سا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.
  f3ExplainFa: «さ» با خوانش «سا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-sa`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.

### سؤال `ex-kana-h6-warm-2` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h6-warm-2
op: keep
id: ex-kana-h6-warm-2
type: kana-listening
targetSkill: vocab
targetConcept: hira-shi
assessesConcepts:
  - hira-shi
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さ
  - id: b
    label: せ
  - id: c
    label: し
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «さ» صدای «سا» است — شنیده‌شده «شی» بود.
  b: «せ» صدای «سه» است — شنیده‌شده «شی» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.
  f3ExplainFa: «し» با خوانش «شی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-shi`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.

### سؤال `ex-kana-h6-warm-3` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h6-warm-3
op: keep
id: ex-kana-h6-warm-3
type: kana-listening
targetSkill: vocab
targetConcept: hira-su
assessesConcepts:
  - hira-su
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: す
  - id: b
    label: さ
  - id: c
    label: し
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «さ» صدای «سا» است — شنیده‌شده «سو» بود.
  c: «し» صدای «شی» است — شنیده‌شده «سو» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.
  f3ExplainFa: «す» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-su`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.

## بلوک 2 · `blk-stn-kxp-09-yoon-ks-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-09-yoon-ks-prereq
kind: rule-prereq
id: blk-stn-kxp-09-yoon-ks-prereq
titleFa: یادآوری ردیف や و دوقلوهای کوچکش
items:
  - glyph: や
    readingFa: یا
    noteFa: یادت هست؟ مستقل — یک ضربهٔ خودش.
  - glyph: ゆ
    readingFa: یو
    noteFa: مستقل — یک ضربهٔ خودش.
  - glyph: よ
    readingFa: یُ
    noteFa: مستقل — یک ضربهٔ خودش.
  - glyph: ゃ
    readingFa: دوقلوی کوچک や
    noteFa: همان شکل، ولی کوچک — به کانای قبل می‌چسبد.
  - glyph: ゅ
    readingFa: دوقلوی کوچک ゆ
    noteFa: همان شکل، ولی کوچک — چسبیده.
  - glyph: ょ
    readingFa: دوقلوی کوچک よ
    noteFa: همان شکل، ولی کوچک — چسبیده.
```

## بلوک 3 · `blk-stn-kxp-09-yoon-ks-step-kyou` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-step-kyou
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-step-kyou
role: notice
bodyFa: '«امروز»: «کیُو». ょ کوچک به き چسبیده و با آن «یک ضربه» شده است — نوشتنِ این واژه را بعدها می‌آموزی؛ الان فقط اندازه را ببین. (آنچه می‌شنوی «کیُ» است: き+ょ. جفت دیگری هم هست — き+ゅ — که «کیو» خوانده می‌شود؛ در تمرین‌ها هر دو را می‌بینی.)'
word:
  ja: きょう
  readingFa: کیُو
  fa: امروز
  highlight:
    - ょ
  beats: 2
```

## بلوک 4 · `blk-stn-kxp-09-yoon-ks-contrast-kyou` — rule-contrast (اسلاید تقابل)
```yaml blk:blk-stn-kxp-09-yoon-ks-contrast-kyou
kind: rule-contrast
id: blk-stn-kxp-09-yoon-ks-contrast-kyou
titleFa: کوچک = فشرده، بزرگ = جدا
a:
  ja: きょう
  readingFa: کیُو
  fa: امروز (۲ ضربه)
  highlight:
    - ょ
  beats: 2
b:
  ja: きよう
  readingFa: کی‌یُو
  fa: این شکل واژه نیست — よ بزرگ جدا مانده (۳ ضربه)
  highlight:
    - よ
  beats: 3
ask:
  questionFa: کدام دو ضربه است؟
  options:
    - id: a
      label: きょう (با ょ کوچک)
    - id: b
      label: きよう (با よ بزرگ)
  correctOptionId: a
  revealFa: «کیُو» دو ضربه است (کیُ — اُو)؛ «کی‌یُو» سه ضربه (کی — یُ — اُو). اندازهٔ ゃゅょ همان فشردگی است.
```

## بلوک 5 · `blk-stn-kxp-09-yoon-ks-step-concept` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-step-concept
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-step-concept
role: explain
titleFa: یُوئون — کوچک یعنی فشرده
bodyFa: کانای کوچک ゃゅょ صدای مستقل ندارد — به کانای قبل می‌چسبد و با آن یک مورا می‌شود. اندازه در ژاپنی معنا دارد؛ مثل فرق «کیــا» و «کی‌یا» در تلفظ فارسی.
miniTable:
  headers:
    - فشرده (۱ مورا)
    - جدا (۲ مورا)
    - شنیدن
  rows:
    - - きゃ = کیا
      - きや = کی‌یا
      - 'فشرده: یک ضربه'
    - - しゃ = شا
      - しや = شی‌یا
      - 'فشرده: یک ضربه'
```

## بلوک 6 · `blk-stn-kxp-09-yoon-ks-predict-kaisha` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-predict-kaisha
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-predict-kaisha
role: notice
bodyFa: این واژه «شرکت» است. حدس بزن و جواب را ببین.
word:
  ja: かいしゃ
  readingFa: کایشا
  fa: شرکت
  highlight:
    - しゃ
  beats: 3
ask:
  questionFa: «しゃ» چند ضربه است؟
  options:
    - id: a
      label: یک ضربه (فشرده)
    - id: b
      label: دو ضربه (شی — یا)
  correctOptionId: a
  revealFa: 'یک ضربه — «کایشا»: کا — اِی — شا. اگر «شی‌یا» بخوانی سه ضربهٔ جدا می‌شود.'
```

## بلوک 7 · `blk-stn-kxp-09-yoon-ks-card-hira-kya` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-kya
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-kya
kanaId: hira-kya
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-09-yoon-ks-card-hira-kyu` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-kyu
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-kyu
kanaId: hira-kyu
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-09-yoon-ks-card-hira-kyo` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-kyo
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-kyo
kanaId: hira-kyo
showRomaji: false
```

## بلوک 10 · `blk-stn-kxp-09-yoon-ks-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-quiz-1
kind: exercise
id: blk-stn-kxp-09-yoon-ks-quiz-1
exerciseIds:
  - ex-kxp-hy1-rec-1
```

### سؤال `ex-kxp-hy1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy1-rec-1
op: keep
id: ex-kxp-hy1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-kya
assessesConcepts:
  - hira-kya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: きゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیا»
  - id: b
    label: «کییا»
  - id: c
    label: «کیو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — きや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ きゅ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این きゃ است — き با ゃ کوچکِ چسبیده. خوانشش «کیا» است.
  f2HintFa: ゃ کوچک فشرده (کیا) — や بزرگ جدا (کی‌یا). اندازه معنا دارد.
  f3ExplainFa: きゃ = «کیا» — き + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-card-hira-kya
```
- هدف: `hira-kya`
- صوت: —
- Hint (F2): ゃ کوچک فشرده (کیا) — や بزرگ جدا (کی‌یا). اندازه معنا دارد.

## بلوک 11 · `blk-stn-kxp-09-yoon-ks-card-hira-sha` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-sha
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-sha
kanaId: hira-sha
showRomaji: false
```

## بلوک 12 · `blk-stn-kxp-09-yoon-ks-card-hira-shu` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-shu
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-shu
kanaId: hira-shu
showRomaji: false
```

## بلوک 13 · `blk-stn-kxp-09-yoon-ks-card-hira-sho` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-sho
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-sho
kanaId: hira-sho
showRomaji: false
```

## بلوک 14 · `blk-stn-kxp-09-yoon-ks-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-quiz-2
kind: exercise
id: blk-stn-kxp-09-yoon-ks-quiz-2
exerciseIds:
  - ex-kxp-hy1-rec-2
```

### سؤال `ex-kxp-hy1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy1-rec-2
op: keep
id: ex-kxp-hy1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-sha
assessesConcepts:
  - hira-sha
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: しゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شی»
  - id: b
    label: «کو»
  - id: c
    label: «شا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شی» خوانشِ し بزرگ است — ゃ کوچک فشرده‌اش را ببین.
  b: «کو» ربطی به しゃ ندارد — ردیف か را با فشرده اشتباه گرفتی.
production: null
feedback:
  f1Fa: این しゃ است — し با ゃ کوچک. خوانشش «شا» در یک ضربه است.
  f2HintFa: 'ゃ کوچک فشرده می‌کند: し «شی» + ゃ = «شا» — یک مورا.'
  f3ExplainFa: しゃ = «شا» — し + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-card-hira-sha
```
- هدف: `hira-sha`
- صوت: —
- Hint (F2): ゃ کوچک فشرده می‌کند: し «شی» + ゃ = «شا» — یک مورا.

## بلوک 15 · `blk-stn-kxp-09-yoon-ks-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-09-yoon-ks-apply
kind: example-set
id: blk-stn-kxp-09-yoon-ks-apply
examples:
  - id: ex-stn-kana-h6-apply-0
    role: varied
    ja: いしゃ
    reading: ایشا
    fa: پزشک
    whyFa: همان しゃ فشرده — با 「いしや» (ای-شی-یا) اشتباه نشود.
```

## بلوک 16 · `blk-stn-kxp-09-yoon-ks-step-byouin` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-step-byouin
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-step-byouin
role: notice
titleFa: جفت معروفِ کوچک/بزرگ
bodyFa: 'یک جفت معروف که حالا می‌توانی کامل بخوانی: びょういん (بیمارستان) در برابر びよういん (آرایشگاه!) — یک نویسهٔ کوچک/بزرگ، دو جهان.'
word:
  ja: びょういん
  readingFa: بیُوین
  fa: بیمارستان
  highlight:
    - ょ
  beats: 4
miniTable:
  headers:
    - شکل
    - صدا
    - واژه
  rows:
    - - は+゛ = ば
      - ب
      - かばん — کیف
    - - ひ+゛ = び
      - ب
      - びょういん — بیمارستان
    - - ふ+゛ = ぶ
      - ب
      - しんぶん — روزنامه
ask:
  questionFa: 「びよういん» (با よ بزرگ) چه معنایی دارد؟
  options:
    - id: a
      label: بیمارستان
    - id: b
      label: آرایشگاه
  correctOptionId: b
  revealFa: آرایشگاه! 「びょういん» (ょ کوچک) بیمارستان است و 「びよういん» (よ بزرگ) آرایشگاه — اندازهٔ یک نویسه معنا را عوض می‌کند.
```

## بلوک 17 · `blk-stn-kxp-09-yoon-ks-step-shashin` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-step-shashin
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-step-shashin
role: notice
titleFa: 'خواندن با یُوئون: しゃしん'
bodyFa: 'حالا یک واژهٔ واقعی با ゃ: しゃしん (عکس). «しゃ» فشردهٔ «ش» + «یا» است — یک ضربه.'
word:
  ja: しゃしん
  readingFa: شاشین
  fa: عکس
  highlight:
    - しゃ
  beats: 2
```

## بلوک 18 · `blk-stn-kxp-09-yoon-ks-rule-yoon` — rule-card (کارت قاعده)
```yaml blk:blk-stn-kxp-09-yoon-ks-rule-yoon
kind: rule-card
id: blk-stn-kxp-09-yoon-ks-rule-yoon
patternJa: きゃ (۱ مورا) ≠ きや (۲ مورا)
titleFa: 'کارت مرجع: یُوئون ゃゅょ'
bodyFa: 'ゃゅょ کوچک = فشرده با کانای قبل (یک مورا)؛ やゆよ بزرگ = مورای مستقل. کوچک/بزرگ را دیدی و شنیدی: اندازه معنا می‌سازد.'
structureTable:
  headers:
    - فشرده (۱ مورا)
    - جدا (۲ مورا)
    - شنیدن
  rows:
    - - きゃ = کیا
      - きや = کی‌یا
      - 'فشرده: یک ضربه'
    - - しゃ = شا
      - しや = شی‌یا
      - 'فشرده: یک ضربه'
    - - きょう (امروز) = کیُو
      - きよう = کی‌یُو
      - معنا فقط در فشرده است
listenWords:
  - null
  - いしゃ
  - きょう
listenNoteFa: صوتِ فرم‌های جدا (きよう و مانند آن) هنوز تولید نشده — فعلاً شکل فشرده را بشنو.
persianBridgeFa: اسم «کیّا» را یک‌تکه می‌گویی؛ اما اگر وسطش مکث کنی «کی‌یا» می‌شود — دو تکهٔ جدا. ゃゅょ کوچک = یک‌تکه؛ やゆよ بزرگ = دوتکه.
honestyLabelFa: ردیف ひ و は را در ایستگاه‌های پیش از این دیده‌ای؛ びょういん همین‌جا کامل خواندنی است.
```

جدول ساختار (dir=rtl):

| فشرده (۱ مورا) | جدا (۲ مورا) | شنیدن |
| --- | --- | --- |
| きゃ = کیا | きや = کی‌یا | فشرده: یک ضربه |
| しゃ = شا | しや = شی‌یا | فشرده: یک ضربه |
| きょう (امروز) = کیُو | きよう = کی‌یُو | معنا فقط در فشرده است |


## بلوک 19 · `blk-stn-kxp-09-yoon-ks-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-routed-1
kind: exercise
id: blk-stn-kxp-09-yoon-ks-routed-1
exerciseIds:
  - ex-kana-h6-asm-1
  - ex-kana-h6-asm-2
  - ex-kana-h6-asm-3
  - ex-kana-h6-asm-4
  - ex-kana-h6-clo-1
```

### سؤال `ex-kana-h6-asm-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-asm-1
op: keep
id: ex-kana-h6-asm-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: عدد ۹'
promptJa: きゅう
promptJaReading: کیوو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیو»
  - id: b
    label: «کیوو»
  - id: c
    label: «کی‌یوو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: واکهٔ پایانی (う) کشیده است — جا نینداز.
  c: یک فشردگی و یک کشش؛ «کی‌یُوو» سه مورای جدا نه.
production: null
feedback:
  f1Fa: 「きゅ» فشرده + 「う» کشش.
  f2HintFa: کیُ-و.
  f3ExplainFa: 「きゅう」 = «کیوو» (۹) — きゅ یک مورا + う.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کیُ-و.

### سؤال `ex-kana-h6-asm-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-asm-2
op: keep
id: ex-kana-h6-asm-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: مهمان'
promptJa: きゃく
promptJaReading: کیاکو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کی‌یاکو»
  - id: b
    label: «کیاکو»
  - id: c
    label: «کیوکو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「きゃ» فشرده است نه «کی‌یا».
  c: 「きょ» نیست — مصوت «ا» است.
production: null
feedback:
  f1Fa: کوچک یا بزرگ؟ یک ضربه یا دو؟
  f2HintFa: کیا-کو.
  f3ExplainFa: 「きゃく」 = «کیاکو» (مهمان) — きゃ یک مورا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کیا-کو.

### سؤال `ex-kana-h6-asm-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-asm-3
op: keep
id: ex-kana-h6-asm-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «امروز»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かいしゃ
  - id: b
    label: きょう
  - id: c
    label: きょ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کای‌شا» = شرکت — واژهٔ دیگری از همین درس.
  c: این فقط «کیو» است — 「う» آخر جا افتاده.
production: null
feedback:
  f1Fa: 'به اندازهٔ «یو» نگاه کن: کوچک یا بزرگ؟'
  f2HintFa: کوچک = فشرده.
  f3ExplainFa: 「きょう» = امروز (۲ مورا).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کوچک = فشرده.

### سؤال `ex-kana-h6-asm-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-asm-4
op: keep
id: ex-kana-h6-asm-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «پزشک»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: しゃしん
  - id: b
    label: いしゃ
  - id: c
    label: しゃい
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شاشِن» = عکس — واژهٔ دیگری از همین درس.
  c: ترتیب واج‌ها را ببین.
production: null
feedback:
  f1Fa: فشرده یا جدا؟
  f2HintFa: ای-شا.
  f3ExplainFa: 「いしゃ» = پزشک — しゃ یک مورا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): ای-شا.

### سؤال `ex-kana-h6-clo-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-kana-h6-clo-1
op: keep
id: ex-kana-h6-clo-1
type: cloze
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: واژهٔ «امروز» را کامل کن — به اندازهٔ کانا دقت کن
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ょ
  - id: b
    label: よ
  - id: c
    label: や
correctOptionId: a
clozeTokens:
  - き
  - null
  - う
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「よ» بزرگ است = دو مورا (کی‌یُو). واژهٔ «امروز» فشرده است — ゃゅょ کوچک لازم است.
  c: 「や» ردیف دیگری است.
production: null
feedback:
  f1Fa: «کیُو» با ょ کوچک نوشته می‌شود — «کیُ» بخشِ اولش یک ضربه است.
  f2HintFa: شکل کوچکِ «یو» کدام است؟
  f3ExplainFa: 「きょう」 = きょ+う — ゃゅょ کوچک = یک مورا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): شکل کوچکِ «یو» کدام است؟

## بلوک 20 · `blk-stn-kxp-09-yoon-ks-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-routed-2
kind: exercise
id: blk-stn-kxp-09-yoon-ks-routed-2
exerciseIds:
  - ex-kana-h6-dec-1
  - ex-kana-h6-dec-2
  - ex-kana-h6-dec-3
  - ex-kana-h6-dec-4
  - ex-kana-h6-lis-1
```

### سؤال `ex-kana-h6-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-dec-1
op: keep
id: ex-kana-h6-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-yoon
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: پزشک'
promptJa: いしゃ
promptJaReading: ایشا
audio: null
audioLineRef: null
options:
  - id: a
    label: «ایشی»
  - id: b
    label: «ایشا»
  - id: c
    label: «ایشان»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「しゃ» = «شا» — «شی» نیست.
  c: «ن» در واژه نیست.
production: null
feedback:
  f1Fa: 「しゃ» فشرده است — «شا» را یک‌تکه بخوان.
  f2HintFa: 'کانا به کانا بخوان: «ای»…'
  f3ExplainFa: «いしゃ» = «ایشا» (پزشک).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-yoon`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ای»…

### سؤال `ex-kana-h6-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-dec-2
op: keep
id: ex-kana-h6-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: شرکت'
promptJa: かいしゃ
promptJaReading: کایشا
audio: null
audioLineRef: null
options:
  - id: a
    label: «گایشا»
  - id: b
    label: «کایشی»
  - id: c
    label: «کایشا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「か» = «کا»، نه «گا».
  b: 「しゃ» = «شا» — «شی» نه.
production: null
feedback:
  f1Fa: 「か» بی‌علامت می‌ماند و 「しゃ» فشرده است — دو صدا را با هم ادا کن.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «かいしゃ» = «کایشا» (شرکت).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

### سؤال `ex-kana-h6-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-dec-3
op: keep
id: ex-kana-h6-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: امروز'
promptJa: きょう
promptJaReading: کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیُون»
  - id: b
    label: «کیُ»
  - id: c
    label: «کیُو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ن» ندارد.
  b: 「う» آخر کشش می‌سازد — بدون آن فقط صدای فشرده می‌ماند.
production: null
feedback:
  f1Fa: きょ یک صدای فشرده است و う کششِ همان واکه را می‌سازد — دو مورا، در یک ضرب.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «きょう» = «کیُو» (امروز).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

### سؤال `ex-kana-h6-dec-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-dec-4
op: keep
id: ex-kana-h6-dec-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: ده / ده‌تا'
promptJa: じゅう
promptJaReading: جوو
audio: null
audioLineRef: null
options:
  - id: a
    label: «جو»
  - id: b
    label: «جوون»
  - id: c
    label: «جوو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: کششِ پایانی «و» جا افتاده — じゅ+う یعنی «جوو».
  b: «ن» اضافه ندارد.
production: null
feedback:
  f1Fa: 「じゅ» فشرده + 「う» کشش = «جوو».
  f2HintFa: 'کانا به کانا بخوان: «ج»…'
  f3ExplainFa: «じゅう» = «جوو» (ده / ده‌تا).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ج»…

### سؤال `ex-kana-h6-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h6-lis-1
op: keep
id: ex-kana-h6-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: きょう
promptJaReading: کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: きよう
  - id: b
    label: きょう
  - id: c
    label: きょ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 'این دوتکه است: کی-یو. واژهٔ شنیده‌شده یک‌تکه است.'
  c: 'کوتاه بود — فقط «کیو»؛ واژهٔ شنیده‌شده کشیده است: «کیو-اُو».'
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

## بلوک 21 · `blk-stn-kxp-09-yoon-ks-routed-3` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-routed-3
kind: exercise
id: blk-stn-kxp-09-yoon-ks-routed-3
exerciseIds:
  - ex-kana-h6-lis-2
  - ex-kana-h6-prd-1
  - ex-kana-p4-dec-shashin
  - ex-kana-p4-rec-yo-small
  - ex-kana-p4-rl-kyou
```

### سؤال `ex-kana-h6-lis-2` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h6-lis-2
op: keep
id: ex-kana-h6-lis-2
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: いしゃ
promptJaReading: ایشا
audio: null
audioLineRef: null
options:
  - id: a
    label: いしや
  - id: b
    label: いしゃ
  - id: c
    label: しゃい
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 'سه‌تکه است: ای-شی-یا. واژهٔ شنیده‌شده دو موراست.'
  c: 'چیدمان برعکس بود: «شا-ای»؛ واژهٔ شنیده‌شده «ای-شا» است.'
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

### سؤال `ex-kana-h6-prd-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-kana-h6-prd-1
op: keep
id: ex-kana-h6-prd-1
type: produce-template
targetSkill: production
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: واژهٔ «امروز» را از قطعه‌ها بساز (ترتیب را رعایت کن)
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
  - id: c2
    ja: ょ
  - id: c1
    ja: き
  - id: c3
    ja: う
acceptedChipOrder:
  - c1
  - c2
  - c3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'ترتیب را بررسی کن: اول き، بعد ょ کوچک، آخر う.'
  f2HintFa: اول き، بعد ょ کوچک، آخر う.
  f3ExplainFa: 「きょう」 = きょ+う (۲ مورا).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): اول き، بعد ょ کوچک، آخر う.

### سؤال `ex-kana-p4-dec-shashin` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kana-p4-dec-shashin
op: keep
id: ex-kana-p4-dec-shashin
type: kana-decode
targetSkill: vocab
targetConcept: kana-yoon
assessesConcepts:
  - hira-shi
  - hira-n
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: عکس'
promptJa: しゃしん
promptJaReading: شاشین
audio: null
audioLineRef: null
options:
  - id: a
    label: «شاشین»
  - id: b
    label: «شی‌یاشین»
  - id: c
    label: «ساشین»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ゃ کوچک با し فشرده می‌شود — «شا»، نه «شی‌یا».
  c: 「し» خوانش «شی» دارد؛ با ゃ «شا» می‌شود، نه «سا».
production: null
feedback:
  f1Fa: به اندازهٔ ゃ نگاه کن — کوچک است؟
  f2HintFa: し+ゃ = «شا» یک ضربه — گزینهٔ «شی‌یاشین» را حذف کن؛ آن ゃ بزرگ می‌خواهد.
  f3ExplainFa: しゃしん = «شاشین» (عکس) — しゃ فشرده + し + ん.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-step-shashin
```
- هدف: `kana-yoon` + `hira-shi` · `hira-n`
- صوت: —
- Hint (F2): し+ゃ = «شا» یک ضربه — گزینهٔ «شی‌یاشین» را حذف کن؛ آن ゃ بزرگ می‌خواهد.

### سؤال `ex-kana-p4-rec-yo-small` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۳ · practice
```yaml ex:ex-kana-p4-rec-yo-small
op: keep
id: ex-kana-p4-rec-yo-small
type: kana-recognition
targetSkill: vocab
targetConcept: kana-yoon
assessesConcepts:
  - hira-yo
lineRef: null
difficulty: 3
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: きょ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیُ (یک ضربه)»
  - id: b
    label: «کی‌یُ (دو ضربه)»
  - id: c
    label: «کی‌یُوو (سه ضربه)»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اگر ょ بزرگ بود «کی‌یُ» می‌شد — اندازه در ژاپنی معنا دارد.
  c: کشش اضافه ندارد — ょ کوچک است، جدا خوانده نمی‌شود.
production: null
feedback:
  f1Fa: به اندازهٔ ょ نگاه کن — کوچک است یا بزرگ؟
  f2HintFa: ょ کوچک با کانای قبلش یک ضربه می‌سازد — گزینهٔ «دو ضربه» را حذف کن.
  f3ExplainFa: きょ = «کیُ» — یک ضربه؛ ょ بزرگ (よ) جدا خوانده می‌شد و دو ضربه می‌شد. اندازه در ژاپنی معنا دارد.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-step-kyou
```
- هدف: `kana-yoon` + `hira-yo`
- صوت: —
- Hint (F2): ょ کوچک با کانای قبلش یک ضربه می‌سازد — گزینهٔ «دو ضربه» را حذف کن.

### سؤال `ex-kana-p4-rl-kyou` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۳ · practice
```yaml ex:ex-kana-p4-rl-kyou
op: keep
id: ex-kana-p4-rl-kyou
type: rule-listening
targetSkill: listening
targetConcept: kana-yoon
assessesConcepts:
  - hira-ki
  - hira-yo
lineRef: null
difficulty: 3
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: きょう
promptJaReading: کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: きょう
  - id: b
    label: きよう
  - id: c
    label: きゅう
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «کی‌یُو» سه ضربه است — شنیدی «کیُو» دو ضربه را.
  c: 「きゅ» «کیو» است — شنیده‌شده «کیُو» با ょ بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-step-kyou
```
- هدف: `kana-yoon` + `hira-ki` · `hira-yo`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
