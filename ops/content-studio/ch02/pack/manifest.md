---
schemaVersion: 1
doc: manifest
gitCommit: 4a400ca57b5181b1817500cc37aaa90c20e441f7
sourceDigest: 190a29b04ec0fc9b7bbb0fec55a3930c2507b6d6b4cfbc3da4f16915f8c39c8e
registryDigest: a0ed615b
payloadDigest: 9e1cd5e1a3f34de104c30b19dbbe0b8e85ec95910e9d829ced748bec94c7e30b
exportedAt: 2026-12-11T20:50:25.908Z
contract: HANASO-CONTENT-PACK/1.0
chapterTitleFa: "فصل ۰۲ — اولین مکالمه: معرفی خود و دیگران"
canDoFa: "در پایان این فصل می‌توانی خودت را معرفی کنی (نام، ملیت و این‌که از کجا آمده‌ای)، دربارهٔ دیگران سؤال بپرسی، حدس نادرست را مودبانه اصلاح کنی و مکالمهٔ ۱۳ خطی این فصل را بفهمی."
level: L2
prerequisiteChapter: kana-foundation-01
dialogueSlug: first-meeting-01
estMinutes: 98
counts: {stations: 23, exercises: 85, words: 11, grammar: 5, expressions: 8, kanji: 2, dialogueLines: 13}
protected: [شناسه‌های سیستمی, روابط Knowledge Registry, پیش‌نیازها, ترتیب ایستگاه‌ها, ترتیب/نوع بلوک‌ها, بانک تسلط, fsrsItems]
editable: [متن‌های فارسی آموزش, متن سؤال, گزینه‌ها(برچسب), پاسخ درست, Hint, بازخورد, مثال‌ها(در محدودهٔ دانش), difficulty, op]
---

# Manifest — فهرست ایستگاه‌ها و شناسه‌های پایدار

## ایستگاه‌ها (به ترتیب گام — ترتیب و پیش‌نیازها محافظت‌شده)

| # | شناسه | نوع | هسته؟ | عنوان | پیش‌نیازها | سؤال‌ها | فایل |
| - | ----- | --- | ----- | ----- | ---------- | ------- | ---- |
| 1 | `stn-fm01-01-anchor` | anchor | هسته | اولین برخورد — شنیدن کل مکالمه | — | 3 | [`stations/stn-fm01-01-anchor.md`](stations/stn-fm01-01-anchor.md) |
| 2 | `stn-fm01-02-vocab` | vocab | هسته | واژه‌های هویت | `stn-fm01-01-anchor` | 5 | [`stations/stn-fm01-02-vocab.md`](stations/stn-fm01-02-vocab.md) |
| 3 | `stn-fm01-03-grammar-desu` | grammar | هسته | جملهٔ سادهٔ «X هست Y» — AはBです | `stn-fm01-02-vocab` | 4 | [`stations/stn-fm01-03-grammar-desu.md`](stations/stn-fm01-03-grammar-desu.md) |
| 4 | `stn-fm01-04-structure` | structure | هسته | ترتیب جمله و حذف «من» | `stn-fm01-03-grammar-desu` | 1 | [`stations/stn-fm01-04-structure.md`](stations/stn-fm01-04-structure.md) |
| 5 | `stn-fm01-05-grammar-qa` | grammar | هسته | پرسیدن و تأیید — ですか و ですね | `stn-fm01-03-grammar-desu` | 5 | [`stations/stn-fm01-05-grammar-qa.md`](stations/stn-fm01-05-grammar-qa.md) |
| 6 | `stn-fm01-06-expression` | expression | هسته | عبارت‌های آشنایی | `stn-fm01-02-vocab` | 5 | [`stations/stn-fm01-06-expression.md`](stations/stn-fm01-06-expression.md) |
| 7 | `stn-fm01-07-listen` | listen | هسته | گوش دادن ۱ — صدای کشیده و آهنگ جمله | `stn-fm01-02-vocab` `stn-fm01-05-grammar-qa` | 5 | [`stations/stn-fm01-07-listen.md`](stations/stn-fm01-07-listen.md) |
| 8 | `stn-fm01-08-practice` | practice | هسته | تمرین — جمع‌بندی بخش اول | `stn-fm01-02-vocab` `stn-fm01-03-grammar-desu` `stn-fm01-05-grammar-qa` `stn-fm01-06-expression` `stn-fm01-07-listen` | 9 | [`stations/stn-fm01-08-practice.md`](stations/stn-fm01-08-practice.md) |
| 9 | `stn-fm01-09-integrate` | integrate | هسته | معرفی خودت | `stn-fm01-08-practice` | 0 | [`stations/stn-fm01-09-integrate.md`](stations/stn-fm01-09-integrate.md) |
| 10 | `stn-fm01-10-reconnect` | anchor | هسته | بازگشت به مکالمه — کیم وارد می‌شود | `stn-fm01-09-integrate` | 3 | [`stations/stn-fm01-10-reconnect.md`](stations/stn-fm01-10-reconnect.md) |
| 11 | `stn-fm01-11-vocab2` | vocab | هسته | واژه‌های بخش دوم | `stn-fm01-10-reconnect` | 5 | [`stations/stn-fm01-11-vocab2.md`](stations/stn-fm01-11-vocab2.md) |
| 12 | `stn-fm01-12-grammar-mo` | grammar | هسته | «هم» — も | `stn-fm01-11-vocab2` | 2 | [`stations/stn-fm01-12-grammar-mo.md`](stations/stn-fm01-12-grammar-mo.md) |
| 13 | `stn-fm01-13-grammar-dewa` | grammar | هسته | «نیست» — では ありません | `stn-fm01-12-grammar-mo` | 2 | [`stations/stn-fm01-13-grammar-dewa.md`](stations/stn-fm01-13-grammar-dewa.md) |
| 14 | `stn-fm01-14-expression` | expression | هسته | واکنش‌های طبیعی در گفتگو | `stn-fm01-13-grammar-dewa` | 7 | [`stations/stn-fm01-14-expression.md`](stations/stn-fm01-14-expression.md) |
| 15 | `stn-fm01-15-listen` | listen | هسته | گوش دادن ۲ — صدای بینی‌دارِ ん و آهنگ پاسخ مودبانه | `stn-fm01-11-vocab2` `stn-fm01-14-expression` | 4 | [`stations/stn-fm01-15-listen.md`](stations/stn-fm01-15-listen.md) |
| 16 | `stn-fm01-16-grammar-kara` | grammar | هسته | گفتن خاستگاه — 〜から きました | `stn-fm01-11-vocab2` | 3 | [`stations/stn-fm01-16-grammar-kara.md`](stations/stn-fm01-16-grammar-kara.md) |
| 17 | `stn-fm01-17-practice` | practice | هسته | تمرین — ترکیب بخش اول و دوم | `stn-fm01-16-grammar-kara` `stn-fm01-15-listen` | 9 | [`stations/stn-fm01-17-practice.md`](stations/stn-fm01-17-practice.md) |
| 18 | `stn-fm01-18-integrate` | integrate | هسته | استفادهٔ واقعی — اصلاح و معرفی کامل | `stn-fm01-17-practice` | 0 | [`stations/stn-fm01-18-integrate.md`](stations/stn-fm01-18-integrate.md) |
| 19 | `stn-fm01-opt-countries` | deepdive | اختیاری | الگوی کشور و ملیت (اختیاری) | `stn-fm01-02-vocab` | 2 | [`stations/stn-fm01-opt-countries.md`](stations/stn-fm01-opt-countries.md) |
| 20 | `stn-fm01-opt-review-desu` | review | اختیاری | تمرین کوتاهِ は و です (اختیاری) | `stn-fm01-03-grammar-desu` | 0 | [`stations/stn-fm01-opt-review-desu.md`](stations/stn-fm01-opt-review-desu.md) |
| 21 | `stn-fm01-opt-jobs` | deepdive | اختیاری | شغل‌ها (اختیاری) | `stn-fm01-13-grammar-dewa` | 3 | [`stations/stn-fm01-opt-jobs.md`](stations/stn-fm01-opt-jobs.md) |
| 22 | `stn-fm01-opt-drill` | review | اختیاری | تمرین تمایزها (اختیاری) | `stn-fm01-17-practice` | 3 | [`stations/stn-fm01-opt-drill.md`](stations/stn-fm01-opt-drill.md) |
| 23 | `stn-fm01-23-kanji` | kanji | هسته | کانجی‌های 人 و 国 | `stn-fm01-02-vocab` `stn-fm01-11-vocab2` | 5 | [`stations/stn-fm01-23-kanji.md`](stations/stn-fm01-23-kanji.md) |

## واحدهای داستانی

### `unit-02-1-saijo-no-aisatsu` — بخش ۱ — سلام و آشنایی (最初のあいさつ)
خط‌های ۱ تا ۸ مکالمه: ۸ واژهٔ هویت + は+です + پرسش/تأیید + آیین آشنایی
ایستگاه‌ها: `stn-fm01-01-anchor` · `stn-fm01-02-vocab` · `stn-fm01-03-grammar-desu` · `stn-fm01-04-structure` · `stn-fm01-05-grammar-qa` · `stn-fm01-06-expression` · `stn-fm01-07-listen` · `stn-fm01-08-practice` · `stn-fm01-09-integrate`

### `unit-02-2-kimu-san-no-shookai` — بخش ۲ — ورود کیم و معرفی (キムさんの紹介)
خط‌های ۹ تا ۱۳ مکالمه: も + نفی مؤدبانه + خاستگاه + واکنش‌ها — و دروازهٔ فهم فصل
ایستگاه‌ها: `stn-fm01-10-reconnect` · `stn-fm01-11-vocab2` · `stn-fm01-12-grammar-mo` · `stn-fm01-13-grammar-dewa` · `stn-fm01-14-expression` · `stn-fm01-15-listen` · `stn-fm01-16-grammar-kara` · `stn-fm01-17-practice` · `stn-fm01-18-integrate` · `stn-fm01-opt-countries` · `stn-fm01-opt-review-desu` · `stn-fm01-opt-jobs` · `stn-fm01-opt-drill` · `stn-fm01-23-kanji`

## بانک تسلط فصل (محافظت‌شده)

- وزن‌ها: {"M1":0.3,"M2":0.2,"M3":0.2,"M4":0.2,"M5":0.1}
- نقشهٔ ضعف: {"M1":["stn-fm01-10-reconnect","stn-fm01-12-grammar-mo"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## مکالمهٔ لنگر — ۱۳ خط (متن کامل در `reference/dialogue.md`)

خطوط: `s-first-meeting-01-l1` · `s-first-meeting-01-l2` · `s-first-meeting-01-l3` · `s-first-meeting-01-l4` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`

## نگاشت انواع سؤال به Renderer (۱۷ نوع پشتیبانی‌شده)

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
- `gist-select` — جست مکالمه
- `kana-recognition` — تشخیص کانا (گلیف → صدا)
- `kana-recall` — بازیافت کانا (روماجی → گلیف)
- `kana-decode` — خوانش واژهٔ کانایی
- `kana-listening` — شنیدن صدا → انتخاب گلیف
- `rule-listening` — شنیدن واژه → انتخاب شکل نوشتاری

## فایل‌های بسته

- `README.md` — دستورالعمل مدل نویسنده
- `manifest.md` — همین فایل
- `stations/stn-fm01-*.md` — 23 فایل ایستگاه
- `reference/{vocabulary,grammar,expressions,kanji,dialogue,audio,knowledge-map,mastery-bank}.md`
- `HANASO-CHAPTER-02-CONTENT-PACK.md` — فایل تجمیعی (همین بسته در یک فایل)
