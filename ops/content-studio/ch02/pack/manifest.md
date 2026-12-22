---
schemaVersion: 1
doc: manifest
gitCommit: 280a337b59932304c68a7efee54fe3553a06b312
sourceDigest: dee9ac20a72633035eb2f1128f8d45f0c4aeb142292caf9da88897cd69e4e55c
registryDigest: 43cde382
payloadDigest: c598d3d96860c352f7efd0d9b62e7920f6d4c259d4419beb26b6a56ea042fd3c
exportedAt: 2026-12-22T18:32:24.236Z
contract: HANASO-CONTENT-PACK/1.0
chapterTitleFa: "فصل ۰۲ — اولین آشنایی و معرفی خود"
canDoFa: "در پایان این فصل می‌توانی خودت را معرفی کنی، دربارهٔ ملیت بپرسی، یک حدس اشتباه را مؤدبانه رد کنی، از خاستگاهت بگویی و به اطلاعات تازه واکنش طبیعی نشان دهی — بدون اینکه لازم باشد مکالمهٔ اصلی را از حفظ بخوانی."
level: L2
prerequisiteChapter: kana-foundation-01
dialogueSlug: first-meeting-01
estMinutes: 115
counts: {stations: 31, exercises: 123, words: 11, grammar: 6, expressions: 8, idioms: 3, kanji: 2, dialogueLines: 13}
protected: [شناسه‌های سیستمی, روابط Knowledge Registry, پیش‌نیازها, ترتیب ایستگاه‌ها, ترتیب/نوع بلوک‌ها, بانک تسلط, fsrsItems]
editable: [متن‌های فارسی آموزش, متن سؤال, گزینه‌ها(برچسب), پاسخ درست, Hint, بازخورد, مثال‌ها(در محدودهٔ دانش), difficulty, op]
---

# Manifest — فهرست ایستگاه‌ها و شناسه‌های پایدار

## ایستگاه‌ها (به ترتیب گام — ترتیب و پیش‌نیازها محافظت‌شده)

| # | شناسه | نوع | هسته؟ | عنوان | پیش‌نیازها | سؤال‌ها | فایل |
| - | ----- | --- | ----- | ----- | ---------- | ------- | ---- |
| 1 | `stn-fm01-01-anchor` | anchor | هسته | اولین برخورد — فقط فهم فضای آشنایی | — | 2 | [`stations/stn-fm01-01-anchor.md`](stations/stn-fm01-01-anchor.md) |
| 2 | `stn-fm01-02-vocab` | vocab | هسته | واژه‌های معرفی و نقش افراد | `stn-fm01-01-anchor` | 5 | [`stations/stn-fm01-02-vocab.md`](stations/stn-fm01-02-vocab.md) |
| 3 | `stn-fm01-nationality` | vocab | هسته | گفتن ملیت با 〜じん | `stn-fm01-02-vocab` | 5 | [`stations/stn-fm01-nationality.md`](stations/stn-fm01-nationality.md) |
| 4 | `stn-fm01-03-grammar-desu` | grammar | هسته | جملهٔ خبری — AはBです | `stn-fm01-nationality` | 6 | [`stations/stn-fm01-03-grammar-desu.md`](stations/stn-fm01-03-grammar-desu.md) |
| 5 | `stn-fm01-04-structure` | structure | هسته | چه وقت می‌توان موضوع را نگفت؟ | `stn-fm01-03-grammar-desu` | 4 | [`stations/stn-fm01-04-structure.md`](stations/stn-fm01-04-structure.md) |
| 6 | `stn-fm01-06-expression` | expression | هسته | شروع و پایان آشنایی | `stn-fm01-03-grammar-desu` | 5 | [`stations/stn-fm01-06-expression.md`](stations/stn-fm01-06-expression.md) |
| 7 | `stn-fm01-05-grammar-qa` | grammar | هسته | سؤال بله/خیر با ですか | `stn-fm01-03-grammar-desu` `stn-fm01-06-expression` | 5 | [`stations/stn-fm01-05-grammar-qa.md`](stations/stn-fm01-05-grammar-qa.md) |
| 8 | `stn-fm01-desune` | grammar | هسته | تأیید با ですね | `stn-fm01-05-grammar-qa` | 5 | [`stations/stn-fm01-desune.md`](stations/stn-fm01-desune.md) |
| 9 | `stn-fm01-07-listen` | listen | هسته | شنیدن کشش واکه‌ها و ضرب‌آهنگ | `stn-fm01-02-vocab` `stn-fm01-nationality` | 4 | [`stations/stn-fm01-07-listen.md`](stations/stn-fm01-07-listen.md) |
| 10 | `stn-fm01-08-practice` | practice | هسته | تمرین هدایت‌شدهٔ معرفی و سؤال | `stn-fm01-03-grammar-desu` `stn-fm01-05-grammar-qa` `stn-fm01-desune` `stn-fm01-07-listen` | 7 | [`stations/stn-fm01-08-practice.md`](stations/stn-fm01-08-practice.md) |
| 11 | `stn-fm01-09-integrate` | integrate | هسته | معرفی خودت در یک موقعیت تازه | `stn-fm01-06-expression` `stn-fm01-08-practice` | 1 | [`stations/stn-fm01-09-integrate.md`](stations/stn-fm01-09-integrate.md) |
| 12 | `stn-fm01-10-reconnect` | anchor | هسته | بازگشت به نیمهٔ دوم مکالمه | `stn-fm01-09-integrate` | 3 | [`stations/stn-fm01-10-reconnect.md`](stations/stn-fm01-10-reconnect.md) |
| 13 | `stn-fm01-asking-person` | vocab | هسته | پرسیدن دربارهٔ یک شخص | `stn-fm01-05-grammar-qa` `stn-fm01-10-reconnect` | 5 | [`stations/stn-fm01-asking-person.md`](stations/stn-fm01-asking-person.md) |
| 14 | `stn-fm01-12-grammar-mo` | grammar | هسته | افزودن معنی «هم» با も | `stn-fm01-10-reconnect` | 5 | [`stations/stn-fm01-12-grammar-mo.md`](stations/stn-fm01-12-grammar-mo.md) |
| 15 | `stn-fm01-11-vocab2` | vocab | هسته | واژهٔ «اهل کره» | `stn-fm01-nationality` `stn-fm01-12-grammar-mo` | 4 | [`stations/stn-fm01-11-vocab2.md`](stations/stn-fm01-11-vocab2.md) |
| 16 | `stn-fm01-13-grammar-dewa` | grammar | هسته | منفی مؤدبانه با ではありません | `stn-fm01-12-grammar-mo` `stn-fm01-11-vocab2` | 4 | [`stations/stn-fm01-13-grammar-dewa.md`](stations/stn-fm01-13-grammar-dewa.md) |
| 17 | `stn-fm01-14-expression` | expression | هسته | رد و اصلاح مؤدبانه با いいえ | `stn-fm01-13-grammar-dewa` | 4 | [`stations/stn-fm01-14-expression.md`](stations/stn-fm01-14-expression.md) |
| 18 | `stn-fm01-reactions` | expression | هسته | واکنش به اطلاعات تازه | `stn-fm01-10-reconnect` `stn-fm01-14-expression` | 4 | [`stations/stn-fm01-reactions.md`](stations/stn-fm01-reactions.md) |
| 19 | `stn-fm01-15-listen` | listen | هسته | شنیدن و نگه‌داشتن صدای ん | `stn-fm01-11-vocab2` | 4 | [`stations/stn-fm01-15-listen.md`](stations/stn-fm01-15-listen.md) |
| 20 | `stn-fm01-origin-words` | vocab | هسته | واژه‌های «از» و «آمدن» | `stn-fm01-13-grammar-dewa` | 5 | [`stations/stn-fm01-origin-words.md`](stations/stn-fm01-origin-words.md) |
| 21 | `stn-fm01-16-grammar-kara` | grammar | هسته | گفتن خاستگاه — 〜から きました | `stn-fm01-reactions` `stn-fm01-origin-words` | 4 | [`stations/stn-fm01-16-grammar-kara.md`](stations/stn-fm01-16-grammar-kara.md) |
| 22 | `stn-fm01-nationality-vs-origin` | grammar | هسته | تفاوت ملیت و خاستگاه | `stn-fm01-nationality` `stn-fm01-16-grammar-kara` | 4 | [`stations/stn-fm01-nationality-vs-origin.md`](stations/stn-fm01-nationality-vs-origin.md) |
| 23 | `stn-fm01-17-practice` | practice | هسته | تمرین اصلاح حدس و گفتن خاستگاه | `stn-fm01-nationality-vs-origin` | 5 | [`stations/stn-fm01-17-practice.md`](stations/stn-fm01-17-practice.md) |
| 24 | `stn-fm01-18-integrate` | integrate | هسته | مأموریت پایانی — گفت‌وگوی واقعی و کوتاه | `stn-fm01-17-practice` | 1 | [`stations/stn-fm01-18-integrate.md`](stations/stn-fm01-18-integrate.md) |
| 25 | `stn-fm01-23-kanji` | kanji | هسته | کانجی 人 — انسان / شخص | `stn-fm01-nationality` `stn-fm01-18-integrate` | 4 | [`stations/stn-fm01-23-kanji.md`](stations/stn-fm01-23-kanji.md) |
| 26 | `stn-fm01-kanji-kuni` | kanji | هسته | کانجی 国 — کشور | `stn-fm01-23-kanji` | 4 | [`stations/stn-fm01-kanji-kuni.md`](stations/stn-fm01-kanji-kuni.md) |
| 27 | `stn-fm01-opt-countries` | deepdive | اختیاری | گسترش الگوی کشور و ملیت (اختیاری) | `stn-fm01-nationality` | 3 | [`stations/stn-fm01-opt-countries.md`](stations/stn-fm01-opt-countries.md) |
| 28 | `stn-fm01-opt-jobs` | deepdive | اختیاری | شغل‌ها و معرفی نقش (اختیاری) | `stn-fm01-02-vocab` `stn-fm01-kanji-kuni` | 4 | [`stations/stn-fm01-opt-jobs.md`](stations/stn-fm01-opt-jobs.md) |
| 29 | `stn-fm01-opt-review-desu` | review | اختیاری | تمرین کوتاه は و です (اختیاری) | `stn-fm01-03-grammar-desu` `stn-fm01-04-structure` `stn-fm01-05-grammar-qa` | 3 | [`stations/stn-fm01-opt-review-desu.md`](stations/stn-fm01-opt-review-desu.md) |
| 30 | `stn-fm01-opt-drill` | review | اختیاری | تمرین تمایزهای دشوار (اختیاری) | `stn-fm01-05-grammar-qa` `stn-fm01-desune` `stn-fm01-12-grammar-mo` `stn-fm01-13-grammar-dewa` `stn-fm01-nationality-vs-origin` | 4 | [`stations/stn-fm01-opt-drill.md`](stations/stn-fm01-opt-drill.md) |
| 31 | `stn-fm01-opt-idioms` | idiom | اختیاری | اصطلاحات ژاپنی: اصطلاح، ضرب‌المثل، ترکیب چهارکانجی | `stn-fm01-14-expression` | 0 | [`stations/stn-fm01-opt-idioms.md`](stations/stn-fm01-opt-idioms.md) |

## واحدهای داستانی

### `mission-1-first-meeting` — مأموریت ۱ — اولین آشنایی
سلام، واژگان پایه، معرفی خود، جملهٔ خبری و سؤال — ایستگاه‌های ۱ تا ۱۱
ایستگاه‌ها: `stn-fm01-01-anchor` · `stn-fm01-02-vocab` · `stn-fm01-nationality` · `stn-fm01-03-grammar-desu` · `stn-fm01-04-structure` · `stn-fm01-06-expression` · `stn-fm01-05-grammar-qa` · `stn-fm01-desune` · `stn-fm01-07-listen` · `stn-fm01-08-practice` · `stn-fm01-09-integrate`

### `mission-2-know-and-correct` — مأموریت ۲ — شناخت و اصلاح
فهم نیمهٔ دوم مکالمه، پرسیدن دربارهٔ افراد، «هم»، نفی و واکنش طبیعی — ایستگاه‌های ۱۲ تا ۱۸
ایستگاه‌ها: `stn-fm01-10-reconnect` · `stn-fm01-asking-person` · `stn-fm01-12-grammar-mo` · `stn-fm01-11-vocab2` · `stn-fm01-13-grammar-dewa` · `stn-fm01-14-expression` · `stn-fm01-reactions`

### `mission-3-nationality-origin` — مأموریت ۳ — ملیت و خاستگاه
شنیدن ん، گفتن مبدأ، تفکیک ملیت/خاستگاه و کاربرد مستقل — ایستگاه‌های ۱۹ تا ۲۴
ایستگاه‌ها: `stn-fm01-15-listen` · `stn-fm01-origin-words` · `stn-fm01-16-grammar-kara` · `stn-fm01-nationality-vs-origin` · `stn-fm01-17-practice` · `stn-fm01-18-integrate`

### `mission-4-kanji` — مأموریت ۴ — خواندن کانجی
شناخت و نوشتن 人 و 国 — ایستگاه‌های ۲۵ و ۲۶
ایستگاه‌ها: `stn-fm01-23-kanji` · `stn-fm01-kanji-kuni`

### `optional-practice` — تمرین بیشتر (اختیاری)
گسترش کشور و ملیت، شغل‌ها، مرور は/です و تمرین تمایزها — ایستگاه‌های ۲۷ تا ۳۰
ایستگاه‌ها: `stn-fm01-opt-countries` · `stn-fm01-opt-jobs` · `stn-fm01-opt-review-desu` · `stn-fm01-opt-drill` · `stn-fm01-opt-idioms`

## بانک تسلط فصل (محافظت‌شده)

- وزن‌ها: {"M1":0.3,"M2":0.2,"M3":0.2,"M4":0.2,"M5":0.1}
- نقشهٔ ضعف: {"M1":["stn-fm01-06-expression","stn-fm01-reactions"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## مکالمهٔ لنگر — ۱۳ خط (متن کامل در `reference/dialogue.md`)

خطوط: `s-first-meeting-01-l1` · `s-first-meeting-01-l2` · `s-first-meeting-01-l3` · `s-first-meeting-01-l4` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`

## نگاشت انواع سؤال به Renderer (۱۸ نوع پشتیبانی‌شده)

- `meaning-select` — تشخیص معنی (متن → فارسی)
- `audio-meaning` — شنیدن → معنی
- `cloze` — جای‌خالی الگو
- `match-in-line` — کدام واژه در این خط است
- `word-order` — چیدن قطعه‌ها به ترتیب
- `speaker-identify` — چه کسی گفت (صوت)
- `response-select` — پاسخ موقعیتی
- `dialogue-order` — ترتیب یک ردیف مکالمه
- `listen-minimal-pair` — جفت کمینهٔ شنیداری
- `listen-who-asked` — شنیداری خالص: چه/از چه کسی پرسید
- `produce-template` — تولید نیمه‌آزاد با قطعه‌ها
- `open-production` — تولید آزاد (متن باز)
- `gist-select` — جست مکالمه
- `kana-recognition` — تشخیص کانا (گلیف → صدا)
- `kana-recall` — بازیافت کانا (روماجی → گلیف)
- `kana-decode` — خوانش واژهٔ کانایی
- `kana-listening` — شنیدن صدا → انتخاب گلیف
- `rule-listening` — شنیدن واژه → انتخاب شکل نوشتاری

## فایل‌های بسته

- `README.md` — دستورالعمل مدل نویسنده
- `manifest.md` — همین فایل
- `stations/stn-fm01-*.md` — 31 فایل ایستگاه
- `reference/{vocabulary,grammar,expressions,kanji,dialogue,audio,knowledge-map,mastery-bank}.md`
- `HANASO-CHAPTER-02-CONTENT-PACK.md` — فایل تجمیعی (همین بسته در یک فایل)
