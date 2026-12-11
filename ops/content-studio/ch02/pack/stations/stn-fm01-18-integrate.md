---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-18-integrate
  type: integrate
  order: 18
  core: true
  prerequisites:
    - stn-fm01-17-practice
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
titleFa: استفادهٔ واقعی — اصلاح و معرفی کامل
objectiveFa: وقتی کسی دربارهٔ تو حدس اشتباه می‌زند، مودبانه اصلاح کنی و خودت را معرفی کنی.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 323
  cumulativeCount: 288
---

# ایستگاه ۱۸ — استفادهٔ واقعی — اصلاح و معرفی کامل

- نوع: `integrate` · هسته: بله · زمان: ~۳′
- هدف: وقتی کسی دربارهٔ تو حدس اشتباه می‌زند، مودبانه اصلاح کنی و خودت را معرفی کنی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-17-practice`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-i2-scene` — character-scene (صحنهٔ ارتباطی)
```yaml blk:blk-i2-scene
kind: character-scene
id: blk-i2-scene
steps:
  - speaker: میکی
    ja: こんにちは！
    reading: konnichiwa!
    fa: سلام!
  - speaker: میکی
    ja: NAMEさんは ちゅうごくじんですか。
    reading: …-san wa chuugokujin desu ka.
    fa: آیا شما چینی هستید؟
    userReply:
      kind: template-build
      promptFa: 'مودبانه جواب بده: «نه، من ایرانی هستم. از ایران آمده‌ام.»'
      chips:
        - id: i2c1
          ja: いいえ、
        - id: i2c2
          ja: わたしは
        - id: i2c3
          ja: イランじんです。
        - id: i2c4
          ja: イランから
        - id: i2c5
          ja: きました。
      acceptedOrders:
        - - i2c1
          - i2c2
          - i2c3
          - i2c4
          - i2c5
  - speaker: میکی
    ja: そうですか。わかりました。
    reading: soo desu ka. wakarimashita.
    fa: آه، این‌طور است. فهمیدم.
```

گام‌های صحنه:

1. **میکی**: こんにちは！［konnichiwa!］ — سلام!
2. **میکی**: NAMEさんは ちゅうごくじんですか。［…-san wa chuugokujin desu ka.］ — آیا شما چینی هستید؟
   - پاسخ کاربر (template-build) — chips: いいえ、(`i2c1`) · わたしは(`i2c2`) · イランじんです。(`i2c3`) · イランから(`i2c4`) · きました。(`i2c5`)
3. **میکی**: そうですか。わかりました。［soo desu ka. wakarimashita.］ — آه، این‌طور است. فهمیدم.

## بلوک 2 · `blk-i2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i2-wrap
kind: wrap-up
id: blk-i2-wrap
titleFa: آفرین! این یک جواب کامل و واقعی بود
itemsFa:
  - تو الان می‌توانی یک حدس نادرست را مودبانه رد کنی و در ادامه، هویت و خاستگاه خودت را بگویی.
  - 'جملهٔ کلیدی: いいえ、わたしは イランじんです。イランから きました。'
```
