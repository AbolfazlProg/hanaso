# CH02 CONTENT PACK IMPORT — گزارش مأموریت (بازبینی، اصلاح و اعمال محتوای فصل ۰۲)

مأموریت: اعمال بستهٔ بازنویسی‌شدهٔ محتوای فصل `first-meeting-01` (HANASO-CONTENT-PACK/1.0) از مسیر رسمی Content Studio، با بازبینی مستقل کامل، اصلاح ایرادهای شناخته‌شده و انتشار ایمن.

## ۱) جریان رسمی اعمال (Content Studio)

1. `apps/web/scripts/content-studio/extract-chapter.ts` → snapshot از منبع واقعی (ADR-008 content-as-code).
2. `validate-pack.ts` روی بستهٔ بازگردانده‌شده → فهرست کامل دیف‌های قابل‌ویرایش (۹۷ سؤال).
3. اعمال فیلد-به‌فیلد روی `chapter-fm01.{exercises,stations,items}.ts` + `dialogue.first-meeting-01.yaml` + `index.ts`.
4. re-extract + re-generate → بستهٔ جدید canonical + `payloadDigest` تازه.
5. `validate-pack.ts` روی بستهٔ regenerate شده: **IMPORT-READY، round-trip byte-به-byte برابر (payloadEqual=true)** — اثبات رسمی ایمپورت.
6. EQA gates روی فصل rebuild شده: سبز (تنها یک یافتهٔ معاف‌شدهٔ پیش‌ موجود: متریال شکل 国).

## ۲) اصلاحات ساختاری/رجیستری (در منبع TS — نه در فایل خروجی)

- `ex-fm01-l2-aud-1`: `targetConcept: gr-dewa-arimsen → listen-final-intonation`، `assessesConcepts → [gr-mo]` (سؤال از ابتدا discriminating نوع جمله از آهنگ پایانی بود).
- `ex-fm01-gate-m4-2`: `targetConcept: listen-vowel-length → identity-question`، `assessesConcepts → [gr-mo, voc-chuugokujin]` (سؤال درک پرسش است، نه کشش واکه).
- `chrk-yoroshiku`: `lineRef: L(9) → L(3)` (خط ۹ یろしく ندارد؛ اولین حضور در خط ۳).
- `voc-anokata`: `termFurigana: あの方[かた] → あの方[あのかた]` (باگ تاریخی furigana).

## ۳) اصلاح ایرادهای بستهٔ نویسنده (بازبینی مستقل ۲۳ ایستگاه + بانک تسلط)

- `ex-fm01-gate-m3-1`: بازگردانی `type: cloze` (فیلد محافظت‌شده) + بازطراحی به cloze واقعی (ね/か/も).
- `ex-fm01-g2-prod-2`: بازگردانی تمرین تولید も (نویسنده آن را به پرسش ですか ساده تبدیل کرده بود — تکراری با gate-m4-2).
- `ex-fm01-l2-aud-1`: بازگردانی گزینه‌های تمایز نوع جمله (خبر/پرسش/نفی) — آموزش listen-final-intonation ایستگاه ۱۵ برقرار ماند.
- ایستگاه کانجی: سه سؤال (`kj-kuni-cloze/reading/exit`) به نسخهٔ kana-only برگشت (韓/中/入 در سطح سنجش ممنوع — K6 gate).
- `ex-fm01-p1-c3-decode-1`: بازگردانی استاندارد آوانگاری دوبل‌واکه (sensee — استاندارد پروژه).
- `ex-fm01-g1-prod-2`: بازگردانی چیپ نام _**NAME**_ (قرارداد موتور).
- چهار مثال بدون صوت committed به جمله‌های دارای audio برگشت داده شد (قرارداد audio-a4).
- `blk-a1-scene`: نشانه‌های قانون intro (کاملاً طبیعی است که… / پایان این فصل) باز‌نشانی شد.
- ~۲۸ نکتهٔ F1/F2 بی‌کلید (R15: عدم لو رفتن پاسخ) بازنویسی شد؛ ~۱۲ rationale بازگردانی/اصلاح (W-E3)؛ ~۱۶ ریدایرکت («خط ۸»، «برگرد»، «کارت») حذف شد (W-E1).
- ۴ کاراکتر کنترل bidi (RLM) حذف شد؛ ی Arabic→Persian اصلاح شد؛ «مؤدبانه/مودبانه» یکدست شد.
- عنوان فصل و canDo و عنوان‌ها/اهداف ۲۳ ایستگاه به نسخهٔ بازنویسی‌شده به‌روز شد.
- صوت: همهٔ ۱۴ خط مکالمه + ۱۱ واژه + ۲ word-form + ۱ جمله دارای فایل committed واقعی هستند (راستی‌آزمایی manifest). صوت جملهٔ `ex-fm01-v2-aud-2` بر اساس AUDIO-UNIT-CONTRACT §۲ کاربرد مجاز واحد جمله است (سنجش کارکرد ذره から).

## ۴) وضعیت تست‌ها و Build

- TypeScript: سبز. Vitest: **۱۵۷۱/۱۵۷۱ (۱۴۳ فایل)** پس از اصلاح محتوا + به‌روزرسانی رشته‌های hardcoded در ۶ فایل تست (کپی‌های تغییریافتهٔ مشروع).
- `validate-pack.ts`: IMPORT-READY + payloadEqual=true.

## ۵) انتشار

- شاخهٔ کاری: `content/ch02-review-import` (بر پایهٔ main + merge ابزار content-studio-ch02).
- دیپلوی Production طبق روال استاندارد (بدون prune/حذف volume؛ پشتیبان DB قبل از انتشار).
