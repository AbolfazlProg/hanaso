# CHECKPOINT_LOG — مأموریت «رفع ریشه‌ای Review + تکمیل Review Hub»

هر checkpoint: چه ثابت شد، چه تغییر کرد، وضعیت push. قالب: تاریخ UTC — کامیت — خلاصه.

## CP-0 — 2026-12-08 — کشف + علت‌های ریشه‌ای (این کامیت)

- کشف کامل معماری Review (fsrs/kana-srs/vocab-srs/سه runner/سه store/library/nav/home).
- شواهد Production: تکمیل stn-fm01-02-vocab (10:29 UTC) → ۸ کارت VOCAB-SRS ثبت شد (مسیر enrollment سالم)؛ ۳ واژهٔ VOCAB-2 به استگاه ناتمام stn-fm01-11-vocab2 تعلق دارند؛ badge nav فقط کانا، Home فقط legacy → «واژه‌ها وارد نشده» توهمِ لایهٔ شمارنده بود.
- R1..R7 ثبت شد: docs/missions/REVIEW-ROOT-CAUSES.md.
- شاخه vocab-review تا CP-0 فقط روی VPS بود (origin/vocab-review = 327dd67e = فقط checkpoint قبلی) — با همین کامیت push می‌شود.
- تغییر کد در CP-0: صفر (فقط اسناد) — خط تولید دست‌نخورده.

## CP-U0 — 2026-12-08 — شروع مأموریت «یکپارچه‌سازی کارت واژگان با موتور کانا» (برنچ review-unify)

- مرجع سالم مشخص شد: kana-review-runner در HEAD = نسخهٔ V9/V10 (#236) — #237 کانا را fork نکرده، فقط preview/embedded به آن اضافه کرده. Restore کانا لازم نیست.
- گزارش اختلاف کامل: docs/missions/VOCAB-CARD-ENGINE-DIFF.md (۱۴ ناحیهٔ اختلاف؛ ۸ مورد Refactor به موتور مشترک، ۲ Restore، ۳ Implement، ۱ fix هویت heartbeat).
- معماری: استخراج verbatim موتور کارت کانا به components/review-card/ و مصرف آن توسط هر دو runner؛ واژگان ۶ فاست (speaking جدید، اختیاری).
- دسترسی push: بدون credential مجاز (توکن افشاشده ممنوع) — کامیت‌ها روی برنچ محلی review-unify؛ PR پس از فراهم‌شدن دسترسی امن.

## CP-U1 — 2026-12-08 17:40 UTC — پیاده‌سازی کامل «یکپارچه‌سازی کارت واژگان» (کامیت f87977a)

- f87977a: موتور کارت کانا VERBATIM به components/review-card/ منتقل شد (card-engine/rating-buttons/session-frame/use-recorder)؛ runner کانا روی kit مصرف شد — اثبات 35/35 marker (اسکریپت verify_kana_identity.py) = تجربهٔ کانا بدون تغییر DOM/رفتار.
- runner واژگان بازسازی شد: ۶ فاست (speaking جدید، اختیاری با gate صوت مستقل)، پشت کارت دفترچهٔ کانا، preview = runner واقعی (جعبه‌های متنی #237 حذف)، embedded برای Review All.
- دو ریشه‌یاب مهم: (۱) cloze #237 روی chapter.dialogue می‌خواند که هرگز وجود نداشت → contextual برای هیچ واژه‌ای جمله نداشت؛ حالا از dialogueSlug بارگذاری می‌شود + چرخش cloze↔situational بر اساس reps. (۲) previewIntervals استاب {0,0,0,0} بود و page profile نمی‌داد → حالا previewKanaSrsIntervals با موتور خود کاربر.
- کانجی شخصی‌سازی‌شده: loadVocabLearnerKanji (فقط ایستگاه‌های completed) → furigana/clean per user (قبلاً taught:false ثابت).
- migration 0013 (additive): vocab_writing_prefs.speaking_enabled.
- تست‌ها: 1464/1464 سبز (۵ تست جدید شامل gate speaking، چرخش contextual، فواصل واقعی، park در صف)؛ tsc=0؛ eslint سبز؛ next build در جریان.
- push/PR: BLOCKED — بدون credential مجاز (توکن افشاشده ممنوع). کامیت‌ها روی review-unify از c596d28.
