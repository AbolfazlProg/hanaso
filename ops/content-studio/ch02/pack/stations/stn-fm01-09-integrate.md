---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-09-integrate
  type: integrate
  order: 11
  core: true
  prerequisites:
    - stn-fm01-06-expression
    - stn-fm01-08-practice
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l8
  objectiveCode: self-intro-production
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: معرفی خودت در یک موقعیت تازه
objectiveFa: یک معرفی کوتاه و شخصی بساز؛ نه بازسازی متن میکی.
knowledge:
  taughtHere:
    - self-intro-production
  cumulativeBeforeCount: 310
  cumulativeCount: 288
---

# ایستگاه ۱۱ — معرفی خودت در یک موقعیت تازه

- نوع: `integrate` · هسته: بله · زمان: ~۴′
- هدف: یک معرفی کوتاه و شخصی بساز؛ نه بازسازی متن میکی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-06-expression` · `stn-fm01-08-practice`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `self-intro-production`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-i11-scene` — scene (کارت صحنه)
```yaml blk:blk-i11-scene
kind: scene
id: blk-i11-scene
titleFa: موقعیت تازه
bodyFa: در کافه با فردی تازه آشنا شده‌ای. او نامت را می‌پرسد. معرفی کوتاهت را خودت بساز؛ قطعهٔ آماده‌ای برایت نمایش داده نمی‌شود.
```

## بلوک 2 · `blk-i11-greeting` — character-scene (صحنهٔ ارتباطی)
```yaml blk:blk-i11-greeting
kind: character-scene
id: blk-i11-greeting
steps:
  - speaker: chr-sora
    ja: こんにちは。
    reading: こんにちは
    fa: سلام.
  - speaker: user
    ja: こんにちは。
    reading: こんにちは
    fa: سلام.
    userReply:
      kind: choice
      promptFa: برای پاسخ به سلام، کدام عبارت مناسب است؟
      options:
        - id: g1
          label: こんにちは
        - id: g2
          label: はじめまして
        - id: g3
          label: よろしく おねがいします
      correctOptionId: g1
```

گام‌های صحنه:

1. **سورا**: こんにちは。［こんにちは］ — سلام.
2. **user**: こんにちは。［こんにちは］ — سلام.
   - پاسخ کاربر (choice)

## بلوک 3 · `blk-i11-open` — exercise (تمرین)
```yaml blk:blk-i11-open
kind: exercise
id: blk-i11-open
exerciseIds:
  - ex-fm01-i11-open
```

### سؤال `ex-fm01-i11-open` — open-production (تولید آزاد (متن باز)) · d۲ · practice
```yaml ex:ex-fm01-i11-open
op: keep
id: ex-fm01-i11-open
type: open-production
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - self-intro-production
  - chrk-hajimemashite
  - chrk-yoroshiku
lineRef: null
difficulty: 2
promptFa: خودت را در این موقعیت معرفی کن. اول خودت تلاش کن؛ سپس نمونهٔ پاسخ را ببین.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production:
  scenarioFa: 'در کافه با یک نفر تازه آشنا شده‌ای. او نامت را می‌پرسد. با یک معرفی کوتاه شروع کن: سلام و آغاز آشنایی، نامت، و در صورت تمایل ملیتت. در پایان، از عبارت مؤدبانهٔ مناسبی استفاده کن.'
  modelAnswerJa: はじめまして。アリです。わたしは イランじんです。よろしく おねがいします。
  modelAnswerFa: از آشنایی‌تان خوشحالم؛ علی هستم. ایرانی‌ام. به امید رابطهٔ خوب.
  checklistFa:
    - با はじめまして یا こんにちは شروع کردم.
    - نامم را گفتم.
    - اگر ملیت را گفتم، از الگوی درست 〜じん استفاده کردم.
    - در پایان از よろしく おねがいします استفاده کردم.
  hintFa: 'به سه بخش فکر کن: آغاز آشنایی، نام، پایان مؤدبانه. اگر ملیت را می‌گویی، نام کشور + じん.'
feedback:
  f1Fa: برای شروع، فقط یک جملهٔ کوتاه بنویس؛ لازم نیست کامل باشد.
  f2HintFa: با はじめまして شروع کن، بعد نامت را بگو.
  f3ExplainFa: 'یک شکل قابل‌قبول: はじめまして。アリです。わたしは イランじんです。よろしく おねがいします。'
assessmentRole: practice
referenceBlockId: blk-i11-scene
```
- هدف: `self-intro-production` + `chrk-hajimemashite` · `chrk-yoroshiku`
- صوت: —
- Hint (F2): با はじめまして شروع کن، بعد نامت را بگو.

## بلوک 4 · `blk-i11-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i11-wrap
kind: wrap-up
id: blk-i11-wrap
titleFa: اولین معرفی خودت
itemsFa:
  - اگر فقط با دیدن قطعه‌های آماده می‌توانستی پاسخ بدهی، این مرحله را دوباره با تمرین شخصی تکرار کن.
  - هدف، رساندن پیام و استفاده از ساختارهای آموخته‌شده است، نه بازتولید یک متن.
```
