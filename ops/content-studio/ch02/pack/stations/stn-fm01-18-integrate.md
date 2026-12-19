---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-18-integrate
  type: integrate
  order: 24
  core: true
  prerequisites:
    - stn-fm01-17-practice
  lineRefs:
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: final-mission
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: مأموریت پایانی — گفت‌وگوی واقعی و کوتاه
objectiveFa: به یک حدس اشتباه پاسخ بده، اطلاعات درست بده و گفت‌وگو را ادامه بده.
knowledge:
  taughtHere:
    - final-mission
  cumulativeBeforeCount: 329
  cumulativeCount: 288
---

# ایستگاه ۲۴ — مأموریت پایانی — گفت‌وگوی واقعی و کوتاه

- نوع: `integrate` · هسته: بله · زمان: ~۵′
- هدف: به یک حدس اشتباه پاسخ بده، اطلاعات درست بده و گفت‌وگو را ادامه بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-17-practice`
- خطوط مکالمه: `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `final-mission`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-i24-scene` — scene (کارت صحنه)
```yaml blk:blk-i24-scene
kind: scene
id: blk-i24-scene
titleFa: موقعیت تازه
bodyFa: در یک دورهمی با شخص تازه‌ای آشنا شده‌ای. یک نفر ملیتت را اشتباه حدس می‌زند. با انتخاب یکی از پروفایل‌های تمرینی، پاسخ مناسب بده و اگر لازم است بگو از کجا آمده‌ای. اول خودت تلاش کن؛ قطعهٔ آماده و نمونهٔ پاسخ تا قبل از تلاش نمایش داده نمی‌شود.
```

## بلوک 2 · `blk-i24-correction` — character-scene (صحنهٔ ارتباطی)
```yaml blk:blk-i24-correction
kind: character-scene
id: blk-i24-correction
steps:
  - speaker: chr-yamada
    ja: ちゅうごくじんですか。
    reading: ちゅうごくじんですか
    fa: چینی هستی؟
  - speaker: user
    ja: いいえ。
    reading: いいえ
    fa: نه.
    userReply:
      kind: choice
      promptFa: برای رد مؤدبانهٔ این حدس، با چه واژه‌ای شروع می‌کنی؟
      options:
        - id: r1
          label: いいえ
        - id: r2
          label: はい
        - id: r3
          label: こんにちは
      correctOptionId: r1
```

گام‌های صحنه:

1. **یامادا**: ちゅうごくじんですか。［ちゅうごくじんですか］ — چینی هستی؟
2. **user**: いいえ。［いいえ］ — نه.
   - پاسخ کاربر (choice)

## بلوک 3 · `blk-i24-open` — exercise (تمرین)
```yaml blk:blk-i24-open
kind: exercise
id: blk-i24-open
exerciseIds:
  - ex-fm01-i24-open
```

### سؤال `ex-fm01-i24-open` — open-production (تولید آزاد (متن باز)) · d۲ · practice
```yaml ex:ex-fm01-i24-open
op: keep
id: ex-fm01-i24-open
type: open-production
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - self-intro-production
  - chrk-iie
  - gr-kara-kimashita
  - nationality-vs-origin
lineRef: null
difficulty: 2
promptFa: در این موقعیت تازه، خودت پاسخ بساز. اول بدون دیدن قطعه‌های آماده تلاش کن.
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
  scenarioFa: 'در یک دورهمی، شخص تازه‌ای ملیتت را اشتباه حدس می‌زند. او می‌گوید: «تو چینی هستی، درست است؟» اما تو چینی نیستی. با استفاده از یکی از این سه پروفایل تمرینی پاسخ بده: ایرانی، ژاپنی یا کره‌ای. حدس اولیه باید با پروفایل انتخاب‌شده واقعاً اشتباه باشد. اگر لازم شد، بگو از کجا آمده‌ای.'
  modelAnswerJa: いいえ、わたしは イランじんです。イランから きました。
  modelAnswerFa: نه، من ایرانی هستم. از ایران آمده‌ام.
  checklistFa:
    - حدس اشتباه را با いいえ واضح رد کردم.
    - ملیت را با الگوی 〜じن بیان کردم.
    - خاستگاه را با 〜から きました گفتم.
    - پاسخم مؤدبانه و قابل‌فهم بود.
  hintFa: 'سه بخش را در نظر بگیر: رد مؤدبانه با いいえ، ملیت با نام کشور + じん، و خاستگاه با مکان + から きました.'
feedback:
  f1Fa: 'برای شروع، فقط رد مؤدبانه را بنویس: いいえ،…'
  f2HintFa: برای رد از いいえ استفاده کن؛ بعد ملیت درست را بگو.
  f3ExplainFa: 'یک شکل قابل‌قبول: いいえ、わたしは イランじんです。イランから きました。'
assessmentRole: practice
referenceBlockId: blk-i24-scene
```
- هدف: `self-intro-production` + `chrk-iie` · `gr-kara-kimashita` · `nationality-vs-origin`
- صوت: —
- Hint (F2): برای رد از いいえ استفاده کن؛ بعد ملیت درست را بگو.

## بلوک 4 · `blk-i24-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i24-wrap
kind: wrap-up
id: blk-i24-wrap
titleFa: مأموریت کامل شد
itemsFa:
  - 'معیار موفقیت: انتقال معنی و استفادهٔ درست از الگوها؛ نه بازتولید دقیق یک متن از پیش نوشته‌شده.'
  - اگر فقط با دیدن قطعه‌های آماده می‌توانستی پاسخ بدهی، این مرحله را دوباره با تمرین شخصی تکرار کن.
```
