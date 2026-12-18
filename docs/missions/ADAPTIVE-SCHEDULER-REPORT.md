# بازطراحی Adaptive Review Scheduler — طراحی و گزارش تفاوت رفتاری (Issue #251)

مأموریت مالک ۲۰۲۶-۱۲-۱۰ «مأموریت دوم: بازطراحی Adaptive Review Scheduler». این سند:
(الف) منطق قبلی را با ارجاع فایل:خط خلاصه می‌کند، (ب) منطق جدید دو-فازی را با تصمیم‌های دقیق
تعریف می‌کند، (ج) تفاوت رفتاری را جدول می‌کند، (د) سیاست انتقال کاربران قبلی را مستند می‌کند.
گزارش نهایی پس از تست/انتشار در انتهای همین سند و در CURRENT_STATE تکمیل می‌شود.

---

## ۱) منطق قبلی (baseline — main @ 2b0a427)

مستند کامل قبلی: `docs/missions/FACET-SELECTION-REPORT.md` (بدون تغییر کد). خلاصه:

1. **ورود تدریجی facet**: واژه فقط با recognition وارد می‌شود
   (`createVocabSrsCard` — scheduler.ts:96-110)؛ بعد از هر submit حداکثر **یک** facet تازه
   با شرط «تثبیت زنجیره‌ی قبل» (`introducePendingFacets` — scheduler.ts:239-293) باز می‌شود.
2. **صف = موعد FSRS**: `buildVocabSrsQueue` (scheduler.ts:204-228) فقط facetهای `due ≤ now`
   را بر اساس `dueMs` (و focus در تساوی) مرتب می‌کند — «انتخاب بر اساس موعدهای جداگانه».
3. **Focus قفل single-facet**: پاسخ again/hard یک facet را focus می‌کند؛ good/easy قفل را
   تخلیه می‌کند (scheduler.ts:142-190).
4. **بدون چرخه‌ی پوشش اولیه**: هیچ تضمینی نیست که همه‌ی روش‌های معتبر واژه به‌ترتیب تجربه شوند.
5. **بدون anti-consecutive**: دو facet هم‌موعده‌ی یک واژه پشت‌سرهم سرو می‌شوند.
6. **Review All**: سه دسته با `schedulerPriority` (موعد→focus→وضعیت یادگیری) ادغام می‌شوند
   (all-queue.ts:107-118) — رفتار صحیح ولی وابسته به صفِ هر دسته.

## ۲) منطق جدید — دو فاز

### ۲.۱ مفاهیم پایه

- **مجموعه‌ی Facetهای معتبر هر واژه** (`validFacets`):
  recognition / listening / active-recall / contextual همیشه معتبر؛
  writing فقط اگر pref نوشتن روشن باشد؛ speaking فقط اگر pref گفتاری روشن **و** صوت مستقل
  واژه موجود باشد (`vocabWordAudioAvailable` — رجیستری DD-119). facet غیرفعال/بی‌محتوا از
  Coverage و از صف حذف می‌شود (هرگز کارت جعلی).
- **پوشش (covered) هر facet**: حداقل یک ارزیابی واقعی دریافت کرده باشد — نشانه‌ی فنی:
  `Card.reps ≥ 1` (کارت FSRS همان facet). facet معتبر با `reps = 0` = **پوشش‌داده‌نشده**.
- **فاز واژه (derivable، پایدار)**: اگر حتی یک facet معتبرِ پوشش‌داده‌نشده وجود دارد →
  **Coverage**؛ وقتی همه‌ی facetهای معتبار پوشش داده شدند → **Adaptive**.
  فاز از روی خود داده‌ها استنتاج می‌شود (خود-ترمیم‌شونده: تغییر pref/صوت، وضعیت را درست
  نگه می‌دارد) و برای مشاهده‌پذیری در ستون `phase` هم ذخیره می‌شود.

### ۲.۲ فاز ۱ — Coverage (پوشش اولیه)

- **ورود**: به‌محض enroll واژه (تکمیل ایستگاه یا backfill)، همه‌ی facetهای معتبر کارت FSRS
  خالی (state=New، due=now) می‌گیرند — سیلِ موعودِ هم‌زمانِ همه‌ی روش‌ها.
- **ترتیب Coverage (قطعی/قابل بازیابی)**: tier-major interleave —
  مرتب‌سازی باند Coverage با کلید `(شاخص‌ی facet در ترتیب قانونی، موعد، wordId)`:
  اول recognition همه‌ی واژه‌های در Coverage، بعد listening همه، …
  ⇒ هر واژه روش‌های خود را **به‌ترتیب قانونی** تجربه می‌کند، کارت‌های واژه‌های مختلف بین
  facetهای یک واژه فاصله می‌اندازند، و «نمایش اجباری همه‌ی روش‌های یک واژه پشت‌سرهم» رخ
  نمی‌دهد (مگر تک‌واژه‌ی صف — بی‌بدیل).
- **تکرار زودتر**: ارزیابی Again/Hard در Coverage → FSRS Learning Steps (due دقیقه‌ای) →
  همان facet در باند Learning دوباره سرو می‌شود — «دور دوم پوشش» فقط برای facet ضعیف،
  مجاز و مبتنی بر FSRS واقعی. facetهای Good/Easy فارغ می‌شوند (موعد FSRS جلو می‌رود) و
  در دور دوم اجباری نمی‌آیند.

### ۲.۳ فاز ۲ — Adaptive Remediation (مرور تطبیقی)

- **دامنه**: فقط facetهای **موجد شرایط و موعددار** (`due ≤ now`) — FSRS موتور زمان‌بندی
  و فواصل باقی می‌ماند؛ اولویت تطبیقی فقط روی **انتخاب از میان** این مجموعه اثر می‌گذارد.
- **اولویت انتخاب (ترتیب صف باند Adaptive)**: امتیاز ضعف نزولی، سپس موعد صعودی، سپس
  ترتیب قانونی facet، سپس wordId (مرتب‌سازی قطعی/کلی):
  `weakness = 2×againCount + hardCount + 1.5×hardStreak + bonus(آخرین ارزیابی: again=2/hard=1) + Card.lapses`
  همه از **سابقه‌ی واقعی** facet (شمارنده‌های افزایشی با decay نوشتاری — نیم‌عمر ۱۴ روز).
- **تازگی**: شمارنده‌ها در هر submit با ضریب `2^(−Δdays/14)` میرایش می‌شوند ⇒ ضعف‌های
  اخیر وزن بیشتری از ضعف‌های قدیمی دارند؛ تکرار Good/Easy میرا + ریست hardStreak ⇒
  «ضعف اصلاح‌شده» محو می‌شود؛ نقاط قوت (بدون again/hard تازه) امتیاز ~صفر دارند و
  فقط وقتی FSRS موعدشان کند سرو می‌شوند — «بی‌دلیل امتحان دوباره» نداریم.
- **ضد-گرسنگی**: مرتب‌سازی ضعف-محورِ بین موعدها + خودِ فواصل FSRS باعث چرخش طبیعی است؛
  هیچ facet موعدداری برای همیشه پشت facet ضعیف‌تر گیر نمی‌کند (با هر grade موعد ضعیف جلو
  می‌رود و دیگر موعددارها بالا می‌آیند).

### ۲.۴ ترتیب نهایی صف واژگان (سه باند)

1. **باند Learning (L)**: تکرارهای Learning/Relearning موعدِ دقیقه‌ای — `dueAt` صعودی.
   (Again/Relearning مطابق Learning Steps و due_at واقعی — اولویت زمانی بحرانی.)
2. **باند Coverage (C)**: facetهای پوشش‌داده‌نشده‌ی معتبر — tier-major (§۲.۲).
3. **باند Adaptive (A)**: facetهای پوشش‌داده‌شده‌ی موعددار — ضعف نزولی (§۲.۳).

جلوی باند C را فقط باند L می‌گیرد: تکرارهای دقیقه‌ای بحرانی‌اند. Adaptive موعددارِ
عقب‌افتاده بعد از Coverage پوشش‌داده‌نشده می‌آید — «اولویت زمانی درست» برای موعدها حفظ
می‌شود چون Coverage هم موعودِ واقعی خودش (due=enroll) را دارد و در همان نشست سرو می‌شود؛
هیچ facet موعدداری از نشست حذف نمی‌شود (سناریوی ۱۲).

**anti-consecutive (§۳)**: در باند‌های C و A، اگر دو مدخل متوالیِ هم‌واژه ردیف شدند،
دومی پس از نزدیک‌ترین مدخلِ واژه‌ی دیگرِ همان باند جابه‌جا می‌شود (قطعی و پایدار) —
مگر این‌که در باند L باشد (تکرار موعددار Relearning = «با دلیل»).

### ۲.۵ ثبت عملکرد هر روش (§۲ مأموریت)

روی کارت (jsonb `facet_stats`، migration افزایشی 0015) برای هر facet:
`covered` · `coverageShown` · `lastRating` · `lastReviewedAt` · `againCount` ·
`hardCount` · `hardStreak` — همه از ارزیابی واقعی. `lapses` و `state/due` از خود کارت FSRS.
سابقه‌ی کامل هر review در `vocab_srs_revlogs` (بی‌تغییر). نوشتار: `writingAttempt`
(خلاصه‌ی موتور auto-correction) در revlog می‌ماند — کمکی برای تشخیص نوع مشکل؛ ارزیابی
نهایی همان چهار دکمه. گفتاری: فقط خودارزیابی واقعی (بدون ادعای تشخیص خودکار تلفظ).
**بدون امتیاز/درصد/Mastery ساختگی.**

### ۲.۶ Review All و دسته‌ی اختصاصی (§۴ مأموریت)

- هر دو مسیر از **همین** scheduler می‌خوانند: `/review/vocab` از `listDueQueueWithCount`
  (سه باند)، و `buildReviewAllQueue` از همان `listDueQueue` — یک موتور، یک منبع.
- Review All همچنان دسته‌ها را با اولویت زمانی واقعی (`schedulerPriority`) ادغام می‌کند؛
  در تساوی زمانی، ترتیب درون‌واژگانی از **rank همین scheduler** می‌آید (نه کلید رفرنس
  الفبایی) ⇒Coverage و Adaptive در Review All دقیقاً با دسته‌ی اختصاصی یکی است.
- نشست Review All مستقل می‌ماند (جدول جدا) — «وضعیت و سابقه‌ی بقیه‌ی دسته‌ها تغییر
  نمی‌کند»؛ grading از هر مسیر همان submit idempotent را می‌زند.

### ۲.۷ شمارنده‌ها (هم-منبعی)

`dueCount` = تعداد واقعیِ همه‌ی مدخل‌های قابل سرو (سه باند، بدون کپ) — همان چیزی که
صف سرو می‌کند؛ `bucketizeFacetCards` (stats.ts) روی همان کارت‌ها همان عدد را می‌دهد
(اصلاح: فیلتر speaking-pref هم در stats اعمال شد تا با پارکِ صف یکی باشد).
بدون شمارنده‌ی جعل‌شده؛ facet غیرفعال/بی‌صوت هیچ‌جا شمرده نمی‌شود.

---

## ۳) تفاوت رفتاری (قدیم → جدید)

| رفتار                     | قدیم                                         | جدید                                                                                       |
| ------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| ورود facetها به مرور      | تدریجی: ۱ facet در هر پاسخ قوی با شرط زنجیره | همه‌ی facetهای معتبر در enroll (کارت New، due=now)                                         |
| اولین تجربه‌ی واژه        | هر facet هر وقت موعدش رسید                   | چرخه‌ی Coverage به‌ترتیب قانونی (tier-major بین واژه‌ها)                                   |
| ترتیب صف                  | dueMs (+focus)                               | سه باند: Learning-step → Coverage → Adaptive(ضعف‌محور)                                     |
| ضعف                       | قفل focus تک‌facet                           | امتیاز ضعف per-facet (decay ۱۴روزه) — همه‌ی ضعف‌ها همزمان فعال                             |
| دو facet هم‌واژه پشت‌سرهم | می‌افتاد                                     | anti-consecutive (مگر تکرار موعددار Learning)                                              |
| Good/Easy                 | قفل focus تخلیه                              | decay شمارنده‌ها + موعد FSRS — «قوت» دوباره زودهنگام سرو نمی‌شود                           |
| رفرش وسط Coverage         | ترتیب صف پین‌شده حفظ                         | همان + بازتولید قطعی از وضعیت پایدار (facet_stats/facets)                                  |
| Review All                | ادغام زمانی + refKey الفبایی در تساوی        | همان ادغام + rank scheduler در تساوی (ترتیب Coverage/Adaptive حفظ)                         |
| شمارنده‌ی واژگان          | facetهای موعددار (writing-pref فیلتر)        | همان + speaking-pref فیلتر + facetهای Coverage (New) شمرده می‌شوند                         |
| migration                 | —                                            | افزایشی: backfill پوشش (facets معتبرِ غایب = کارت New) + ستون facet_stats/phase؛ هیچ reset |

## ۴) سیاست انتقال کاربران قبلی (§۵ مأموریت)

- سوابق FSRS، revlogها و موعدها **دست‌نخورده** — هیچ reset ای نیست.
- کارت‌های موجود: facetهایی که کارت FSRS دارند و `reps ≥ 1` → «پوشش‌داده‌شده» — از
  ابتدا وارد Coverage **نمی‌شوند**.
- فقط facetهای معتبرِ فاقد کارت (یا کارتِ `reps = 0` از الگوی تدریجی قدیم) → باند
  Coverageِ باقی‌مانده، به‌ترتیب قانونی. کارت New در همان backfill افزایشی ساخته می‌شود
  (`ensureCoverageFacets` — idempotent، فقط افزودن؛ اجرا از همان backfill که
  Home/Hub/vocab/Review All می‌زنند).
- ردیف‌های legacy w/s قبلاً migrate/retired شده‌اند (ROOT-FIX) — بی‌تغییر.
- Migration 0015 فقط دو ستون افزایشی (`facet_stats` jsonb، `phase` text) — rollback =
  deploy image قبلی (ستون‌ها برای image قدیمی بی‌اثر؛ در rollback دست نمی‌خورد).
- تست rollback: migrate جلو/عقب بدون خطا + idempotent (integration).

## ۵) دامنه‌ی صریح

- این بازطراحی روی **موتور واژگان (vocab-srs)** اعمال می‌شود — شش روش مأموریت دقیقاً
  facetهای واژه‌اند. کانا موتور مستقل V9 خودش را دارد (ابعاد + چرخه‌ی intraday) و
  بی‌تغییر می‌ماند؛ Review All هر دو را با اولویت زمانی واقعی ادغام می‌کند (همان قانون
  فعلی). اگر مالک بخواهد کانا هم دو-فازی شود، مأموریت بعدی است.
- UI کارت/دکمه‌ها/session دست‌نخورده — منطق جدید کاملاً جدا از UI (scheduler/store).

## ۶) برنامه‌ی اجرا (مرحله‌ها — هر یک commit+push)

- **A0** Checkpoint: این سند + اسناد مأموریت + Issue #251 + برنچ `feat/adaptive-review-scheduler`.
- **A1** migration 0015 + schema (facet_stats/phase) + scheduler.ts (بازنویسی هسته‌ی خالص:
  validFacets/ensureCoverage/facetStats/سه باند/vocabPriority) — تست واحد هسته.
- **A2** store.ts (هر دو پیاده‌سازی): enroll معتبر-محور، ensureCoverageFacets، submit
  (facetStats/decay/phase، حذف introducePendingFacets)، listDueQueueWithCount (باند‌ها
  - فیلتر صوت per-word)، stats.ts (فیلتر speaking) — تست‌ها.
- **A3** session-reconcile (priorityOf قابل‌تزریق) + all-queue (rank tie-break) + backfill
  (ensureCoverage) — تست‌ها (۱۲ سناریوی §۶).
- **A4** integration (Pg) + کیفیت (tsc/eslint/prettier/stylelint) + گزارش نهایی.
- **A5** PR → CI → GHCR → Backup → Deploy مرحله‌ای → تست مرورگر واقعی Production
  (Coverage → Adaptive با حساب آزمایشی) → مستندسازی SHA نهایی.

---

## ۷) گزارش A4 — ۱۲ سناریوی §۶ + دروازه‌های کیفیت (تاریخ: ۲۰۲۶-۱۲-۱۰)

فایل اختصاصی `apps/web/tests/unit/adaptive-scheduler.test.ts` — هر سناریوی اجباری
مأموریت، شماره‌گذاری س۱..س۱۲ دقیقاً مطابق متن مالک، هرکدام یک `it` مستقل:

| #   | سناریو (متن مالک)                                | اثبات                                                                                                                                         |
| --- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| س۱  | شش facet معتبر → ترتیب اولیه ۱..۶                | enroll واژه‌ی صوت‌دار → صف دقیقاً [recognition→speaking]، همه باند coverage، dueCount=6                                                       |
| س۲  | غیرفعال/بی‌صوت وارد Coverage نشوند               | writing خاموش → فاست متریالیزه نمی‌شود؛ واژه‌ی بی‌صوت → speaking صادقانه حذف؛ شمارش ۵+۴                                                       |
| س۳  | refresh/خروج-ورود وسط Coverage ترتیب را حفظ کند  | دو Good واقعی → بازسازی صف تازه = همان ترتیب بقیه‌ی قانونی؛ clearSession+ensureSession = همان صف؛ rebuild دوم = rebuild اول (قطعی)            |
| س۴  | Again → Relearning زودتر مطابق FSRS              | submit Again → stateAfter=1، requeued=true (همان نشست)؛ صف در +۲ دقیقه: باند steps قبل از coverage؛ due دقیقه‌ای واقعی                        |
| س۵  | Hard ثبت و تمرکز بیشتر در چرخه تطبیقی            | facetStats: hardCount/hardStreak/lastRating ثبت؛ weaknessOf>0 در برابر Good=0                                                                 |
| س۶  | Good/Easy حذف بی‌دلیل از تاریخچه/مواعد نکند      | revlog دو ردیف با rating ها؛ هر شش فاست روی کارت؛ due جلو رفته؛ در FAR دوباره برمی‌گردد                                                       |
| س۷  | بعد از پایان Coverage انتخاب واقعاً تطبیقی       | پوشش کامل → phase='adaptive'؛ هر شش مدخل در باند adaptive                                                                                     |
| س۸  | ضعف شنیداری → مرور بیشتر همان مهارت              | دو Hard شنیداری → listening اول در باند adaptive؛ قوی‌ها فقط بعد از؛ ضعف قدیمیِ اصلاح‌شده decay شده پایین‌تر از ضعف تازه                      |
| س۹  | جلوگیری از تکرار متوالی یک واژه (مگر Relearning) | دو واژه × ۶ فاست: tier-major + spreadWords → هیچ دو هم‌واژه‌ی متوالی جز دنباله‌ی ته‌صف؛ تکرار steps (Relearning موعددار) = پشت‌سرهم «با دلیل» |
| س۱۰ | Review All و مرور اختصاصی دقیقاً یک منطق         | برش vocab در buildReviewAllQueue = دقیقاً همان ترتیب listDueQueue همان store (رشته‌ی id:slot برابر رشته‌ی wordId:facet)                       |
| س۱۱ | شمارنده‌ها با تعداد واقعی واجد شرایط و موعددار   | ۶+۵=۱۱؛ کپ صف ۳ اما dueCount=۱۱؛ خاموش‌کردن writing → ۹ در صف و شمارنده با هم                                                                 |
| س۱۲ | هیچ کارت/facetی با خروج گم نشود                  | نشست ۱۲تایی → دو submit → clearSession → rebuild = ۱۰ باقی‌مانده همه حاضر؛ دو فاستِ امتیازخورده در FAR دوباره در صف                           |

**یافته‌ی واقعی از پروب‌ها (مهم):** کارت New با Good/Hard/Again وارد Learning Steps می‌شود
(state=1، due دقیقه‌ای) و فقط Easy مستقیم Review می‌شود (state=2)؛ از state=2، Hard در
Review می‌ماند (due~۹ روز) و Again به Relearning (state=3) می‌رود — همه‌ی این‌ها در
باند steps/adaptive دقیقاً بازتابیده و در س۴/س۸ پین شده‌اند. فاصله‌ی واقعی زیر
دکمه‌ها همین موتور است.

**کیفیت (A4):** واحد **۱۵۴۲/۱۵۴۲** (۱۴۱ فایل؛ +۱۲ سناریو) · tsc=0 · eslint=0 ·
prettier clean (۷ فایل بازفرمت شد) · stylelint=0. Integration (Pg) در CI اجرا می‌شود.

## ۸) گزارش A5 — انتشار و بازتست زنده (۲۰۲۶-۱۲-۱۰): مأموریت کامل شد

PR #252 → squash → main @ **fdf62d89** → GHCR (run 48433463070) → backup (TOC 52) →
deploy مرحله‌ای: **migration 0015 اعمال (journal 15→16)** → health اول-try
commit=fdf62d89. بازتست زنده با حساب تازه (سناریوی مالک ایستگاه ۱-۲): Coverage زنده
۶۶ نوبت (۱۱ واژه × ۶ روش معتبر) با ترتیب tier-major قانونی و صفر جفت هم‌واژه‌ی
متوالی؛ Good/Again واقعی → Learning Steps دقیقه‌ای + بازگشت کارت Again در باند steps
اول صف؛ Review All = دسته‌ی اختصاصی رشته‌به‌رشته؛ شمارنده‌ی nav ۸۴ = 0+65+19 دقیق؛
§۵ روی داده‌ی واقعی: هر ۶۸ کارت production migration خورده، revlogها دست‌نخورده.
جزئیات کامل در CURRENT_STATE (بخش RELEASE) و CP-A5 در CHECKPOINT_LOG.
