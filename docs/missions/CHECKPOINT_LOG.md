# CHECKPOINT_LOG — مأموریت «رفع ریشه‌ای Review + تکمیل Review Hub»

هر checkpoint: چه ثابت شد، چه تغییر کرد، وضعیت push. قالب: تاریخ UTC — کامیت — خلاصه.

## CP-0 — 2026-12-08 — کشف + علت‌های ریشه‌ای (این کامیت)

- کشف کامل معماری Review (fsrs/kana-srs/vocab-srs/سه runner/سه store/library/nav/home).
- شواهد Production: تکمیل stn-fm01-02-vocab (10:29 UTC) → ۸ کارت VOCAB-SRS ثبت شد (مسیر enrollment سالم)؛ ۳ واژهٔ VOCAB-2 به استگاه ناتمام stn-fm01-11-vocab2 تعلق دارند؛ badge nav فقط کانا، Home فقط legacy → «واژه‌ها وارد نشده» توهمِ لایهٔ شمارنده بود.
- R1..R7 ثبت شد: docs/missions/REVIEW-ROOT-CAUSES.md.
- شاخه vocab-review تا CP-0 فقط روی VPS بود (origin/vocab-review = 327dd67e = فقط checkpoint قبلی) — با همین کامیت push می‌شود.
- تغییر کد در CP-0: صفر (فقط اسناد) — خط تولید دست‌نخورده.
