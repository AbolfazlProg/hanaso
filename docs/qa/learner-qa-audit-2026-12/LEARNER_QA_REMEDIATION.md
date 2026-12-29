# اصلاحاتِ ممیزی زبان‌آموز HANASO (LEARNER_QA_REMEDIATION)

تاریخ: 2026-12-30 · شاخهٔ `audit/learner-qa-2026-12` · مبنا: `LEARNER_QA_FINDINGS.json` (۳۶ یافته)

## ۱. اصل کار

هر یافته در **ریشه** اصلاح شد (موتور درس / رندرر / منبع تألیف)، نه با وصلهٔ سطحی؛ برای هر ریشه یک تست regression نوشته شد
(`apps/web/tests/unit/learner-qa-regression.test.ts`) تا عود مجدد در CI متوقف شود. محتوای درس ۲ فقط از مسیر رسمی بازتولید شد
(`build-n5l02-yaml.py` → `publish-n5l02.ts` → prettier) و بستهٔ محتوای درس ۱ با `extract-chapter.ts` → `generate-pack.ts`.
هیچ فایل تولیدشده‌ای دستی ویرایش نشد.

## ۲. جدول یافته ← اصلاح ← تست

| شناسه | اولویت | وضعیت | اصلاح (ریشه) | تست / شواهد |
| --- | --- | --- | --- | --- |
| L3-0008 | P1 | **Fixed (unit + regression; awaits learner re-test)** | موتور: فیلد اختیاری `titleFa` برای ایستگاه در schema و `compile.ts` (عنوان نویسنده ← عنوان کوتاه، هرگز جملهٔ هدف)؛ منبع درس ۲: ۳۰ عنوان کوتاه یادگیرنده‌محور (STATION_TITLES) و بازتولید رسمی. در نتیجهٔ دروازه و صفحهٔ مسیر هم همین عنوان‌ها می‌آید. | Regression: هر ۳۰ ایستگاه عنوان فارسی ≤ ۶۰ نویسه و ≠ objectiveFa (L3-0008) |
| L3-0009 | P1 | **Fixed (unit + regression; awaits learner re-test)** | محتوای درس ۱: ۳۵ رشته با «この» به‌جای «این» اصلاح شد (ex1/ex2/ex3/stations). | اسکن کل رشته‌های فارسی درس ۱: هیچ «この» پیش از واژهٔ فارسی نیست |
| L3-0013 | P1 | **Fixed (unit + regression; awaits learner re-test)** | درس ۱: جای‌خالی そうですکا به «そう___か。」 (پاسخ です)؛ دو تمرین تکراری (reactions، desune) و تمرین تکرالی سوم (grammar-mo) که تست regression پیدا کرد به تمرین درک‌مطلب (gist-select، recall-first) تبدیل شدند. | clozeTokens=['そう',null,'ک.a']؛ بدون جفت تکراری (type+prompt+key) در هر ایستگاه؛ EQA-3 سبز |
| L3-0017 | P1 | **Fixed (unit + regression; awaits learner re-test)** | قانون صدای صادقانه در مسیر یادگیری: `isRealAudioUrl`، فیلتر ورودی‌های `/poc-audio/` در station-payload، `audioAvailable` فقط با دارایی واقعی، کنترل ▶ غیرفعال + «فایل صوتی این مکالمه هنوز آماده نشده است» (خطا/دکمهٔ مرده نه). صدای جدید تولید نشد. | payload درس ۲: بدون URL جایگزین، audioAvailable=false؛ درس ۱: صدا فعال می‌ماند |
| L3-0021 | P1 | **Fixed (unit + regression; awaits learner re-test)** | موتور: عنوان بلوک هرگز کد هدف نیست («جملهٔ کلیدی» به‌عنوان جایگزین) + گارد سخت C-TITLE-LEAK؛ «the politeness ladder» در منبع فارسی شد. | هیچ عنوان بلوکی بدون حرف فارسی نیست (درس ۲) |
| L3-0028 | P1 | **Fixed (unit + regression; awaits learner re-test)** | موتور: تمرین order_build فقط سینی چینش واژه (chunks) دارد؛ chips/acceptedChipOrder دیگر تولید نمی‌شود (۴ تمرین). | هیچ تمرینی هم chunks و هم chips ندارد |
| L3-0032 | P1 | **Fixed (unit + regression; awaits learner re-test)** | قانون ضدنشت در دروازه: در compile (`gatePromptJa`) و در صفحهٔ assessment (گارد زمان اجرا): جملهٔ پاسخ کامل حذف، cloze با جای خالی (＿＿) ارسال می‌شود. | ۲۴ آیتم دروازه: promptJa بدون پاسخ؛ ۱۰ آیتم cloze دقیقاً یک جای خالی |
| L3-0003 | P2 | **Fixed (unit + regression; awaits learner re-test)** | `isReview` فقط وقتی فصل قبلاً «فهمیده» شده (status=understood)؛ پیش‌تر هر فصل غیرفعال «حالت مرور» بود. | typecheck؛ بازآزمایی مرورگر پس از انتشار |
| L3-0005 | P2 | **Open — owner decision (two transliteration standards)** | اصلاح‌نشده — دو استاندارد آوانویسی (تصمیم مالک). | — |
| L3-0010 | P2 | **Fixed (unit + regression; awaits learner re-test)** | عنوان اسلاید «سه nationality» → «سه ملیت، یک الگو». | عنوان‌های ایستگاه nationality بدون واژهٔ انگلیسی |
| L3-0012 | P2 | **Fixed (unit + regression; awaits learner re-test)** | ریشه در محتواست نه موتور: قانون پوشاندن کلید (جایگزینی «…») دست‌نخورده ماند؛ ۷ متنِ پیش از افشا که پاسخ را (حتی به‌صورت زیررشته) نام می‌بردند بازنویسی شدند: درس ۱ (g4-meaning ×۲، g14-cloze، kj26-shape/reading، or30-ha-mo) و درس ۲ (w6، p5، e4، t2). | اسکن همهٔ تمرین‌های درس ۱ و ۲: هیچ f1/f2/دلیل گزینه حاوی برچسب پاسخ نیست (L3-0012 regression)؛ R3/R15 سبز |
| L3-0015 | P2 | **Fixed (unit + regression; awaits learner re-test)** | برچسب آیتم‌های مکالمه از کل رجیستری فصل‌ها حل می‌شود؛ id بدون برچسب هرگز خام نمایش داده نمی‌شود. | برچسب chrk-konnichiwa در payload درس ۲ موجود |
| L3-0018 | P2 | **Fixed (unit + regression; awaits learner re-test)** | ۴ رشته با «ن» فارسی داخل じん اصلاح شد. | اسکن منبع درس ۱ |
| L3-0020 | P2 | **Fixed (unit + regression; awaits learner re-test)** | مخزن روی نخستین دستهٔ پرِ زبان‌آموز باز می‌شود؛ ردیف تب‌های متناقضِ «به‌زودی» داخل فهرست حذف شد (تب‌های رجیستری بالای صفحه منبع واحد). | typecheck + بازآزمایی مرورگر |
| L3-0022 | P2 | **Fixed (unit + regression; awaits learner re-test)** | موتور: برچسب «عبارت کلیدی:» به‌جای «هایلایت:» (۵۶ بلوک). | هیچ «هایلایت:» در بدنهٔ بلوک‌های درس ۲ نیست |
| L3-0023 | P2 | **Fixed (unit + regression; awaits learner re-test)** | روماجی ۱۱ خط مکالمهٔ درس ۲ واژه‌به‌واژه شد. | هیچ رشتهٔ روماجی چسبیده ≥۱۴ حرف |
| L3-0025 | P2 | **Fixed (unit + regression; awaits learner re-test)** | ۵ مورد じゃありません → では ありません (شکل آموخته‌شده در درس ۱). | اسکن رشته‌های درس ۲ |
| L3-0030 | P2 | **Fixed (unit + regression; awaits learner re-test)** | موتور: «شنیداری» فقط وقتی صدا واقعی هست (وگرنه «خواندن»)؛ ۴۹ تمرین درس ۲ اکنون «خواندن» برچسب می‌خورند. | Unit: skillLabel |
| L3-0031 | P2 | **Fixed (unit + regression; awaits learner re-test)** | ۴۶ ارجاع «جزوه» در منبع درس ۲ به زبان یادگیرنده بازنویسی شد. | اسکن رشته‌ها: هیچ «جزوه» |
| L3-0037 | P2 | **Fixed (unit + regression; awaits learner re-test)** | اسلاید نوشتن ایستگاه‌های ۲۶/۲۷ به بلوک `writing-practice` (موتور مشترک نوشتن؛ دادهٔ 母/父 موجود) تبدیل شد. | بلوک writing-practice با کاراکتر درست + دادهٔ ضربه |
| L3-0001 | P3 | **Fixed (unit + regression; awaits learner re-test)** | redirect دائمی /login و /signup به مسیرهای auth. | پس از انتشار: HTTP 308 |
| L3-0002 | P3 | **Fixed (unit + regression; awaits learner re-test)** | CTA پس از ثبت‌نام «شروع یادگیری» (نام آن کاری که می‌کند). | بازآزمایی مرورگر |
| L3-0004 | P3 | **Fixed (unit + regression; awaits learner re-test)** | ۲۵ سرنخ افشاگر بازنویسی شد (۲۳ در درس ۲، ۳ در درس ۱)؛ W-E1 (بدون ارجاع به «کارت»/«صحنه») سبز. | هیچ سرنخ «با X آغاز می‌شود» در تمرین‌های گزینه‌ای درس ۲؛ ۳ سرنخ درس ۱ |
| L3-0006 | P3 | **Fixed (unit + regression; awaits learner re-test)** | هدف لمسی دکمهٔ «سرنخ» ≥ ۳۶px (min-h-9). | بازآزمایی هندسی مرورگر |
| L3-0007 | P3 | **Fixed (unit + regression; awaits learner re-test)** | نکتهٔ فوریگانا فقط برای واژه‌های کانجی‌دار نمایش داده می‌شود. | typecheck؛ بازآزمایی کارت مرور |
| L3-0011 | P3 | **Fixed (unit + regression; awaits learner re-test)** | promptJa «わたしは イランじんです。」 به تمرین نقش は اضافه شد. | promptJa تمرین g4-ha-role |
| L3-0019 | P3 | **Fixed (unit + regression; awaits learner re-test)** | خط پوشش هم‌تراز با شمار «کارت در مخزن»: عبارت‌های تک‌واژه‌ایِ دستهٔ واژه (قانون دو-برچسب) در taught/enrolled شمرده می‌شوند. | typecheck؛ بازآزمایی هاب مرور (۹۳ = ۹۳) |
| L3-0024 | P3 | **Fixed (unit + regression; awaits learner re-test)** | خوانش داخل پرانتز در پرسش تمرین (仕事（しごと）) حذف شد؛ رندر فوریگانا تنها خوانش است. | بازآزمایی مرورگر |
| L3-0026 | P3 | **Fixed (unit + regression; awaits learner re-test)** | گزینه‌های انحرافی تکه‌واژه‌ای تمرین دعوت با عبارت کامل (ありがとう، いただきます) جایگزین شد. | گزینه‌های t4 |
| L3-0027 | P3 | **Fixed (unit + regression; awaits learner re-test)** | بازخورد «دو قطعه» → «سه تایل». | f1 تمرین p5؛ هیچ «دو قطعه» |
| L3-0033 | P3 | **Fixed (unit + regression; awaits learner re-test)** | متن آغاز دروازه وفادار به بانک (وعدهٔ شنیداری فقط با آیتم شنیداری)؛ جملهٔ تکراری حذف. | typecheck + بازآزمایی مرورگر |
| L3-0034 | P3 | **Fixed (unit + regression; awaits learner re-test)** | دکمهٔ «آزمون دوباره» در نتیجهٔ دروازه (reset سمت کلاینت؛ نمره‌دهی سمت سرور). | fa.curriculum.gateRetry؛ بازآزمایی مرورگر |
| L3-0035 | P3 | **Fixed (unit + regression; awaits learner re-test)** | خط «پاسخ درست: … —» از توضیح دروازه حذف می‌شود (gateExplanation). | Unit: gateExplanation |
| L3-0036 | P3 | **Fixed (unit + regression; awaits learner re-test)** | شمارندهٔ پاسخ‌داده‌شده برچسب گرفت. | fa.curriculum.gateAnsweredCount |
| L3-0038 | P3 | **Fixed (unit + regression; awaits learner re-test)** | جای خالی cloze در متن پرسش‌ها یکدست (＿＿)؛ پیش‌نمایش خالی به‌جای «؟». | بازآزمایی مرورگر |
| L3-0039 | P3 | **Fixed (unit + regression; awaits learner re-test)** | وضعیت پخش فقط با رویداد playing واقعی؛ کلیک در حال پخش = توقف. | typecheck؛ بازآزمایی مرورگر |

## ۳. تغییرات موتور (خارج از محتوا)

1. **Lesson Engine (`compile.ts`, `types.ts`)**: عنوان کوتاه ایستگاه از منبع (`titleFa`)؛ عنوان بلوک هرگز کد هدف نویسنده نیست (گارد سخت `C-TITLE-LEAK`)؛ برچسب «عبارت کلیدی» به‌جای «هایلایت»؛ تمرین چینش فقط یک سینی پاسخ دارد؛ بلوک `writing-practice` از کارت نویسنده؛ قانون ضدنشت پاسخ در دروازه (`gatePromptJa`).
2. **صدای صادقانه (`audio-manifest`/`station-payload`/`line-audio-button`)**: ورودی‌های `/poc-audio/` هرگز به‌عنوان صدای جمله به کنترل‌ها داده نمی‌شوند؛ `audioAvailable` فقط با دارایی واقعی؛ کنترل غیرفعال + متن صادقانه.
3. **برچسب مهارت (`skillLabel`)**: «شنیداری» فقط وقتی صدا هست.
4. **پوشاندن کلید (`grading.ts`)**: آگاه به مرز واژه و توالی کامل.
5. **دروازه (`mastery-gate.tsx`)**: متن وفادار به بانک، دکمهٔ «آزمون دوباره»، بدون خط تکراری، شمارندهٔ برچسب‌دار.
6. **مرور/مخزن**: خط پوشش هم‌تراز با شمار کارت؛ مخزن روی نخستین دستهٔ پر باز می‌شود؛ نکتهٔ فوریگانا فقط برای واژه‌های کانجی‌دار.

## ۴. موارد نیازمند تصمیم مالک (اصلاح‌نشده)

- **L3-0005** — دو استاندارد آوانویسی فارسی در محصول هست (`translit-standard.ts`: «سهن‌سهی»، «تُوکیُو» با گیت محتوا؛ `vocab-srs/pronunciation.ts`: «سِنسِی»، «توکیو» با تست واحد مستقل). انتخاب استاندارد یکتا تصمیم محصول است و در این مأموریت دخل‌وتصرف نشد.
