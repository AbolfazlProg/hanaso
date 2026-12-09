---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-23-kanji
  type: kanji
  order: 23
  core: true
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
    - s-first-meeting-01-l10
  objectiveCode: OBJ-FM01-KANJI-JIN-KUNI
  teachesConcepts:
    - kanji-jin-in-nationalities
    - kanji-kuni-in-countries
  estMinutes: 7
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - kj-rec-kj-4eba
    - kj-wri-kj-4eba
    - kj-rec-kj-56fd
    - kj-wri-kj-56fd
titleFa: کانجی‌های 人 و 国 — شکل نوشتاری ملیت‌ها
objectiveFa: 'دو کانجیِ نهفته در واژه‌های ملیتی که یاد گرفتی (日本人، 中国人، イラン人، 韓国人) را بشناس: شکل، معنا، اجزا، خوانش درون واژه و ترتیب نوشتن'
knowledge:
  taughtHere:
    - OBJ-FM01-KANJI-JIN-KUNI
    - kanji-jin-in-nationalities
    - kanji-kuni-in-countries
    - kj-4eba
    - kj-56fd
  cumulativeBeforeCount: 325
  cumulativeCount: 293
---

# ایستگاه ۲۳ — کانجی‌های 人 و 国 — شکل نوشتاری ملیت‌ها

- نوع: `kanji` · هسته: بله · زمان: ~۷′
- هدف: دو کانجیِ نهفته در واژه‌های ملیتی که یاد گرفتی (日本人، 中国人، イラン人، 韓国人) را بشناس: شکل، معنا، اجزا، خوانش درون واژه و ترتیب نوشتن
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l8` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `OBJ-FM01-KANJI-JIN-KUNI` · `kanji-jin-in-nationalities` · `kanji-kuni-in-countries` · `kj-4eba` · `kj-56fd`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `sc-kanji-intro` — scene (کارت صحنه)
```yaml blk:sc-kanji-intro
kind: scene
id: sc-kanji-intro
titleFa: دو کانجی که تا حالا دیده‌ای
bodyFa: 'چهار واژهٔ ملیت این فصل — 日本人 (にほんじん)، 中国人 (ちゅうごくじん)، イラン人 (イランじん) و 韓国人 (かんこくじん) — همه از دو کانجی مشترک ساخته شده‌اند: 人 (انسان) و 国 (کشور). تا حالا صدایشان را شنیدی و معنی‌شان را یاد گرفتی؛ حالا خودِ شکل‌ها را جدا می‌کنیم.'
```

## بلوک 2 · `kcard-jin` — kanji-card (کارت کانجی)
```yaml blk:kcard-jin
kind: kanji-card
id: kcard-jin
kanjiId: kj-4eba
anchorWordIds:
  - voc-nihonjin
  - voc-chuugokujin
  - voc-iranjin
  - voc-kankokujin
noteFa: '人 یعنی «انسان/شخص». کانجی تصویری است: دو ضربه که از بالا شروع می‌شوند و به پایین باز می‌شوند — مثل دو پای آدمی که راه می‌رود (K1+K2 ادغام‌شده: کانجی ساده، جزء مستقل ندارد). این کانجی آخرِ همهٔ ملیت‌های این فصل می‌نشیند و «بودنِ آدمِ آن سرزمین» را می‌سازد: 日本人 = ژاپنی، 中国人 = چینی، イラン人 = ایرانی، 韓国人 = کره‌ای. با 入 (ورود) قاطی‌اش نکن — ضربه‌های 入 پایین‌تر همدیگر را قطع می‌کنند؛ دو پای 人 هیچ‌وقت همدیگر را قطع نمی‌کنند.'
```
→ حقایق کانجی در `reference/kanji.md`

## بلوک 3 · `blk-ex-kanji-jin-shape` — exercise (تمرین)
```yaml blk:blk-ex-kanji-jin-shape
kind: exercise
id: blk-ex-kanji-jin-shape
exerciseIds:
  - ex-fm01-kj-jin-shape
```

### سؤال `ex-fm01-kj-jin-shape` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-kj-jin-shape
op: keep
id: ex-fm01-kj-jin-shape
type: meaning-select
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: این کانجی چه معنایی دارد؟
promptJa: 人
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: سرزمین، کشور
  - id: b
    label: یادگیری، درس
  - id: c
    label: انسان، شخص
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این معنای 国 است — کانجیِ دیگرِ همین ایستگاه؛ 人 یعنی خودِ آدم.
  b: یادگیری/درس معنای واژه‌های دیگری از فصل‌های بعد است — 人 با آن‌ها کاری ندارد.
feedback:
  f1Fa: شکلِ خودِ آدم است — دو ضربهٔ جدا از بالا.
  f2HintFa: 'به شکل نگاه کن: دو ضربه که از بالا شروع می‌شوند و به پایین باز می‌شوند.'
  f3ExplainFa: 人 = انسان/شخص. دو ضربهٔ جدا از بالا؛ همین کانجی آخرِ همهٔ واژه‌های ملیت این فصل می‌نشیند.
assessmentRole: practice
referenceBlockId: kcard-jin
```
- هدف: `kj-4eba`
- صوت: —
- Hint (F2): به شکل نگاه کن: دو ضربه که از بالا شروع می‌شوند و به پایین باز می‌شوند.

## بلوک 4 · `blk-ex-kanji-jin-reading` — exercise (تمرین)
```yaml blk:blk-ex-kanji-jin-reading
kind: exercise
id: blk-ex-kanji-jin-reading
exerciseIds:
  - ex-fm01-kj-jin-reading
```

### سؤال `ex-fm01-kj-jin-reading` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-kj-jin-reading
op: keep
id: ex-fm01-kj-jin-reading
type: audio-meaning
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
  - voc-nihonjin
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: گوش بده — در این واژه، کانجی 人 چه خوانشی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-nihonjin
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: にん
  - id: c
    label: ひと
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: にん خوانشِ دیگری از همین کانجی است که در شمارش آدم‌ها می‌آید (さんにん = سه نفر) — در واژه‌های ملیت، «جین» می‌شنوی.
  c: ひと خوانشی است که وقتی کانجی تنها و بدون پسوند است می‌آید — در にほんじん آخرِ واژه «جین» است.
feedback:
  f1Fa: واژهٔ شنیده‌شده با «نی‌هون‌جین» تمام شد — 人 داخل آن «جین» خوانده می‌شود.
  f2HintFa: 'آخر واژه را بشنو: …جین.'
  f3ExplainFa: در にほんじん (نی‌هون‌جین) کانجی 人 با خوانش «じん» می‌آید — همهٔ ملیت‌های این فصل همین خوانش را دارند.
assessmentRole: practice
referenceBlockId: kcard-jin
```
- هدف: `kj-4eba` + `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): آخر واژه را بشنو: …جین.

## بلوک 5 · `kcard-kuni` — kanji-card (کارت کانجی)
```yaml blk:kcard-kuni
kind: kanji-card
id: kcard-kuni
kanjiId: kj-56fd
anchorWordIds:
  - voc-chuugokujin
  - voc-kankokujin
noteFa: '国 یعنی «کشور». کانجی ترکیبی است: یک قاب چهارگوش (囗 — مرز یک سرزمین) و داخلش 玉 (گنج/گوهر): «سرزمینی که چیزهای گران‌بها دارد». 中国 (ちゅうごく) یعنی چین — «سرزمین میانه» — و 韓国 (かんこく) یعنی کره؛ 国 در هر دو «کشور» را می‌سازد. در واژه‌های این فصل با خوانش «کُوک» می‌آید: ちゅうごく、かんこく.'
```
→ حقایق کانجی در `reference/kanji.md`

## بلوک 6 · `blk-ex-kanji-kuni-cloze` — exercise (تمرین)
```yaml blk:blk-ex-kanji-kuni-cloze
kind: exercise
id: blk-ex-kanji-kuni-cloze
exerciseIds:
  - ex-fm01-kj-kuni-cloze
```

### سؤال `ex-fm01-kj-kuni-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-kj-kuni-cloze
op: keep
id: ex-fm01-kj-kuni-cloze
type: cloze
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - kj-4eba
  - kj-56fd
  - voc-kankokujin
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'عبارت کیم را با کانجی درست کامل کن (خط ۱۲): «از کره آمدم»'
promptJa: かんこく___ きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: 人
  - id: b
    label: 国
  - id: c
    label: ひと
correctOptionId: a
clozeTokens:
  - かんこく
  - null
  - ' きました。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 国 سرِ واژه‌های سرزمین می‌نشیند (かんこく، ちゅうごく) — دنبالهٔ واژه «اهلِ آن سرزمین» یعنی 人 است؛ 国 دوباره آخرِ واژه نمی‌نشیند.
  c: ひと خوانشِ تنها-خواندنِ این کانجی است — در واژه‌های ملیت، دنباله با じん خوانده می‌شود و شکل نوشتاری‌اش 人 است.
feedback:
  f1Fa: かんこく = کره؛ آخرش «انسانِ آن سرزمین» می‌نشیند — 人.
  f2HintFa: 'واژهٔ شنیده‌شدهٔ مکالمه: かんこくじん.'
  f3ExplainFa: かんこくじん (کره‌ای) = かんこく + 人 — دنبالهٔ هر ملیت همین کانجی است.
assessmentRole: practice
referenceBlockId: kcard-kuni
```
- هدف: `voc-kankokujin` + `kj-4eba` · `kj-56fd`
- صوت: —
- Hint (F2): واژهٔ شنیده‌شدهٔ مکالمه: かんこくじん.

## بلوک 7 · `wp-kanji-jin-kuni` — writing-practice (تمرین نوشتن)
```yaml blk:wp-kanji-jin-kuni
kind: writing-practice
id: wp-kanji-jin-kuni
characters:
  - 人
  - 国
initialMode: guided
instructionsFa: 'اول تماشا کن: ترتیب ضربه‌های این کانجی خودش در بوم نوشته می‌شود و شکلِ نهایی‌اش همان‌جا می‌ماند. بعد با دکمهٔ «شروع تمرین نوشتن» وارد تمرین شو — یک بار با راهنمای خط‌چین بکش و در پایان از حافظه بنویس.'
```

## بلوک 8 · `blk-ex-kanji-kuni-reading` — exercise (تمرین)
```yaml blk:blk-ex-kanji-kuni-reading
kind: exercise
id: blk-ex-kanji-kuni-reading
exerciseIds:
  - ex-fm01-kj-kuni-reading
```

### سؤال `ex-fm01-kj-kuni-reading` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-kj-kuni-reading
op: keep
id: ex-fm01-kj-kuni-reading
type: cloze
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: 'خوانش کانجی 国 را در این واژه کامل کن (خط ۱۰): «کره‌ای»'
promptJa: かん___じん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: こく
  - id: b
    label: くに
  - id: c
    label: ごく
correctOptionId: a
clozeTokens:
  - かん
  - null
  - じん
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: くに خوانشِ تنها-خواندنِ 国 است — وقتی کانجی بی‌هیچ واژه‌ای تنها می‌آید؛ داخل واژه‌های سرزمین با «کُوک» می‌آید.
  c: 'ごく همان خوانشِ وسطِ ちゅうごくじん (چینی) است — در かんこくじん سرِ واژه بدون تغییر می‌آید: かん-こく-じん.'
feedback:
  f1Fa: 'واژهٔ شنیده‌شده سه بخش دارد: かん + خوانشِ درون‌واژه‌ایِ 国 + じん.'
  f2HintFa: 'وسط واژه را بشنو: …کُوک…'
  f3ExplainFa: かんこくじん = かん + こく + じん — 国 در سرِ واژه‌های سرزمین با こく می‌آید؛ در ちゅうごく خوانش به ごく تغییر می‌کند.
assessmentRole: practice
referenceBlockId: kcard-kuni
```
- هدف: `kj-56fd` + `voc-kankokujin`
- صوت: —
- Hint (F2): وسط واژه را بشنو: …کُوک…

## بلوک 9 · `blk-ex-kanji-exit` — exercise (تمرین)
```yaml blk:blk-ex-kanji-exit
kind: exercise
id: blk-ex-kanji-exit
exerciseIds:
  - ex-fm01-kj-exit
```

### سؤال `ex-fm01-kj-exit` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-kj-exit
op: keep
id: ex-fm01-kj-exit
type: audio-meaning
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts:
  - kj-4eba
  - voc-chuugokujin
lineRef: s-first-meeting-01-l6
difficulty: 2
promptFa: گوش بده — این واژه با کدام کانجی تمام می‌شود؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: 人
  - id: b
    label: 国
  - id: c
    label: ひと
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 国 سرِ واژه‌های سرزمین می‌نشیند (かんこく، ちゅうごく) — دنبالهٔ واژه‌های ملیت نیست.
  c: ひと خوانشِ تنها-خواندن است، نه شکلِ نوشتاری — دنبالهٔ ملیت‌ها کانجی 人 است.
feedback:
  f1Fa: شنیده‌شده ちゅうごくじん (چینی) بود — همهٔ ملیت‌ها با 人 تمام می‌شوند.
  f2HintFa: 'آخرِ واژه را بشنو: …جین.'
  f3ExplainFa: ちゅうごくじん = سرزمینِ چین + 人 (انسانِ آن سرزمین) — دنبالهٔ همهٔ ملیت‌های این فصل همین کانجی است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin` + `kj-4eba`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): آخرِ واژه را بشنو: …جین.

## بلوک 10 · `wrapup-kanji` — wrap-up (جمع‌بندی)
```yaml blk:wrapup-kanji
kind: wrap-up
id: wrapup-kanji
titleFa: جمع‌بندی ایستگاه کانجی
itemsFa:
  - 人 = انسان/شخص — دو ضربهٔ جدا از بالا؛ آخرِ هر ملیت (日本人، 中国人、イラン人، 韓国人) با خوانش «جین»
  - 国 = کشور — قاب مرز + گوهر داخل؛ در ちゅうごく (چین) و かんこく (کره) با خوانش «کُوک»
  - هر دو کانجی حالا وارد مرور روزانهٔ حافظه‌ات می‌شوند — هم به شکلِ تشخیص (دیدن و یادآوری) هم به شکل نوشتن (kj-rec / kj-wri).
```
