---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-09-integrate
  type: integrate
  order: 9
  core: true
  prerequisites:
    - stn-fm01-08-practice
  lineRefs: []
  objectiveCode: self-intro-production
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: null
  fsrsItems: []
titleFa: معرفی خودت
objectiveFa: یک معرفی کوتاه و واقعی دربارهٔ خودت بساز.
knowledge:
  taughtHere:
    - self-intro-production
  cumulativeBeforeCount: 310
  cumulativeCount: 289
---

# ایستگاه ۹ — معرفی خودت

- نوع: `integrate` · هسته: بله · زمان: ~۳′
- هدف: یک معرفی کوتاه و واقعی دربارهٔ خودت بساز.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-08-practice`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `self-intro-production`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-i1-scene` — character-scene (صحنهٔ ارتباطی)
```yaml blk:blk-i1-scene
kind: character-scene
id: blk-i1-scene
steps:
  - speaker: میکی
    ja: こんにちは！
    reading: konnichiwa!
    fa: سلام!
  - speaker: میکی
    ja: はじめまして、ミキです。
    reading: hajimemashite, miki desu.
    fa: از آشنایی‌تان خوشبختم؛ میکی هستم.
  - speaker: میکی
    ja: よろしく おねがいします。
    reading: yoroshiku onegai shimasu.
    fa: خوشحال می‌شوم از آشنایی با شما. حالا نوبت توست؛ معرفی کوتاه خودت را بساز.
    userReply:
      kind: template-build
      promptFa: معرفی کوتاه خودت را بساز. در جای نام، نام خودت را بگذار.
      chips:
        - id: ic1
          ja: はじめまして、
        - id: ic2
          ja: ___NAME___
        - id: ic3
          ja: です。
        - id: ic4
          ja: よろしく おねがいします。
      acceptedOrders:
        - - ic1
          - ic2
          - ic3
          - ic4
      nameSlotChipId: ic2
```

گام‌های صحنه:

1. **میکی**: こんにちは！［konnichiwa!］ — سلام!
2. **میکی**: はじめまして、ミキです。［hajimemashite, miki desu.］ — از آشنایی‌تان خوشبختم؛ میکی هستم.
3. **میکی**: よろしく おねがいします。［yoroshiku onegai shimasu.］ — خوشحال می‌شوم از آشنایی با شما. حالا نوبت توست؛ معرفی کوتاه خودت را بساز.
   - پاسخ کاربر (template-build) — chips: はじめまして、(`ic1`) · ___NAME___(`ic2`) · です。(`ic3`) · よろしく おねがいします。(`ic4`)

## بلوک 2 · `blk-i1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i1-wrap
kind: wrap-up
id: blk-i1-wrap
titleFa: اولین معرفی کوتاه تو
itemsFa:
  - 'حالا می‌توانی این جمله را برای خودت بسازی: はじめまして、[نام تو]です。よろしく おねがいします。'
  - اگر می‌خواهی، یک‌بار بلند بخوان تا طبیعی‌تر شود.
```
