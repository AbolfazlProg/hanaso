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

## CP-U2 — 2026-12-08 18:20 UTC — پذیرش §۱۰ با شواهد زندهٔ UI + پالش (کامیت 8812754)

- تست UI واقعی: build تولیدی + یک Postgres محلی واقعی (PGlite over the wire، هر ۱۴ مهاجرت) — ثبت‌نام واقعی کاربر آزمایشی روی wire، ولی صفحاتِ مرور در الگوی چند-اتصالهٔ درول روی پل deadlock می‌دادند (buildQueue داخل تراکنش از پول جدا می‌خواند — در production با pool≥2 هرگز رخ نمی‌دهد)؛ راه پذیرش: هارنس محلی ui-proof (فقط سندباکس، کامیت نشد) که runnerهای واقعی را با کارت‌های resolve شدهٔ واقعی رندر می‌کند.
- ۲۴ اسکرین‌شات (۵ سطح × front/back × موبایل 375/دسکتاپ 1280) در download/review-unify-ui/: قاب/سایه/بوردِ کانا یکسان، LEAK RULE (فرانت تشخیص فقط 私)، فواصل واقعی FSRS زیر دکمه‌ها (دوباره=۱۰ دقیقه، سخت=۶ روز، خوب=۷ روز، آسان=۱۰ روز — دقیقاً خروجی previewKanaSrsIntervals)، پشت کارت = دفترچهٔ کانا (پاسخ اول + ruby درس‌نداده + مثال واقعی دیالوگ + نکته)، استیجر نوشتن «حرف ۱ از ۴» با همان WritingCanvas.
- فیکس‌های پالش از همین پاس: HintDot → span[role=button] (nested-button = HTML نامعتبر — اصل کانا هم داشت)، خط task حالت‌آگاه contextual (cloze↔situational) و حذف خط تکراری، فلش ← روی دکمهٔ آشکارسازی واژگان مثل کانا، لاگ شدن catch صفحات (قبلاً ساکت بود).
- راستی‌آزمایی نهایی: tsc=0، vitest 1464/1464 (130 فایل)، eslint سبز، next build سبز.
- محدودیت صادقانه: اسکرین‌شات‌ها روی هارنس محلی‌اند (نه Production)؛ تعاملات ژستی/ضبط با اثبات ۳۵/۳۵ marker + تست‌ها پوشش داده می‌شوند؛ اعتبارسنجی نهایی پس از deploy با حساب آزمایشی.
