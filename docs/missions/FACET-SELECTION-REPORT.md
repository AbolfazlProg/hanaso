# گزارش منطق انتخاب و سوییچ Facetها — تحلیل رفتار واقعی فعلی (بدون هیچ تغییر)

مأموریت §۸ — فقط مستندسازی. همهٔ ادعاها با «فایل:خط» از کد main @ 80e6b76 پشتیبانی می‌شوند. این گزارش بعد از WRITING-UX هم معتبر است (هیچ تغییری در منطق انتخاب داده نشد).

## ۱) مدل پایه — یک کارت منطقی، شش زمان‌بند مستقل FSRS

هر واژه یک `VocabSrsCard` دارد با **شش Facet مستقل**: recognition / listening / active-recall / contextual / writing / speaking — هر کدام FSRS Card خودش (state/stability/difficulty/due/reps/lapses) + زمان `introducedAt` خودش (`modules/vocab-srs/scheduler.ts:79-94`). یعنی «روش‌های مرور» یک واژه مثل شش کارت جدا زمان‌بندی می‌شوند و امتیاز یکی هیچ اثری روی موعدهای بقیه ندارد. کانای موازی دقیقاً همین مدل را روی ابعاد خودش دارد (`modules/kana-srs/scheduler.ts`).

## ۲) ترتیب و اولویت انتخاب — چه چیزی کارت بعدی می‌شود؟

صف در `buildVocabSrsQueue` (scheduler.ts:204-228) ساخته می‌شود:

1. **فقط Facetهای سرِ قرار وارد می‌شوند**: `due ≤ now` (خط 211).
2. **مرتب‌سازی: موعدِ نزدیک‌تر اول** (`a.dueMs - b.dueMs`) — scheduler.ts:223.
3. **هم‌موعدها: اولویت با Facetِ Focus** (`Number(b.isFocus) - Number(a.isFocus)`).
4. سقف نتیجه: ۵۰ نوبت (`slice(0, min(limit,50))`).

در **مرور همه (میکس)** سه دسته (کانا/واژگان/کارت‌های درس) با `schedulerPriority` ادغام می‌شوند: `[موعد، focus؟، وضعیت یادگیری]` — یعنی هم‌موعدها: focus اول، بعد کارت‌های در حال یادگیری/بازآموزی (state 1/3 — قدم‌های دقیقه‌ای) مقدم بر تثبیت‌شده، و New آخر (`modules/review/session-reconcile.ts:61-66`)؛ در تساوی کامل، ترتیب دسته kana→vocab→legacy و بعد کلید رفرنس (`modules/review/all-queue.ts:107-118`). تکرار یک slot در میکس با dedupe روی `kind+id+facet` ممنوع است (خط 107).

**تصمیم نهایی با سرور است**: صفحهٔ مرور صف را از store می‌خواند و ترتیب همان ترتیب FSRS است؛ runner هرگز shuffle نمی‌کند (`vocab-review-runner.tsx`: `const [deck] = useState(() => [...cards])`) و session پین‌شده (صف + اشاره‌گر + وضعیت reveal) همان کارت را بعد از refresh برمی‌گرداند (`store.reconcileSession` — ادغام صف پین‌شده با مجموعهٔ تازهٔ موعدها؛ کارت جاری تا وقتی معتبر است حفظ می‌شود).

## ۳) Facetهای ضعیف — قفل Focus

`applyVocabSrsReview` (scheduler.ts:142-190): پاسخ `again`/`hard` آن Facet را **focus** می‌کند و `focusStreak` بالا می‌رود؛ پاسخ `good`/`easy` روی همان Facet شمارنده را کم می‌کند و در صفر قفل باز می‌شود. Facetِ focus در هم‌موعدها اول سرو می‌شود و در UI با نشان «ضعیف» می‌آید (library: `nextFocus` + weakBadge). «ضعف» هرگز امتیاز/جریمه نیست — فقط اولویت صف + نشان.

## ۴) Facetهای مرورنشده — ورود تدریجی (gradual entry)

`createVocabSrsCard` (scheduler.ts:96-110): واژه فقط با **recognition** وارد می‌شود. بعد از هر submit، `introducePendingFacets` (scheduler.ts:239-293) **حداکثر ONE Facet جدید** وارد می‌کند و به شرط «تثبیت زنجیرهٔ قبل» (`stable = state ≥ 2` یعنی Review/Relearning):

- listening ← recognition تثبیت‌شده
- active-recall ← recognition + listening
- contextual ← + active-recall
- writing ← + contextual (و فقط اگر pref نوشتن روشن باشد)
- speaking ← همان زنجیرهٔ خوانشی (نوشتن مستقل است — خاموش‌کردن نوشتن، گفتاری را نمی‌بندد) + pref گفتاری + وجود صوت مستقل واژه

نتیجه: چرخهٔ روش‌ها «تدریجی» است — هر پاسخ قوی حداکثر یک روش تازه باز می‌کند، هرگز سیل کارت تازه نمی‌آید.

## ۵) جلوگیری از تکرار چند روشِ یک واژه پشت سر هم

**قاعدهٔ صریح anti-repeat وجود ندارد** — و این واقعیت فعلی است. سازوکارهای عملیِ کاهش تکرار:

- هر Facet بعد از پاسخ، موعدش جداگانه جلو می‌رود → دوباره هم‌موعده شدن نادر می‌شود؛
- ورود تدریجی (یک Facet در هر submit) یعنی در عمل معمولاً فقط یک روش واژهٔ جدید موعد دارد؛
- در میکس، dedupe مانع دوبار سرو شدنِ همان slot می‌شود و KIND_ORDER فقط در تساوی کامل دخالت می‌کند.

اما دو Facet از یک واژه که واقعاً هم‌موعده‌اند (مثلاً هر دو ۱۰ دقیقه بعد از again) **پشت سر هم می‌آیند** (ترتیب صرفاً due+focus است). اگر مالک بخواهد «همان واژه دو روش متوالی نگیرد»، این یک تصمیم محصول جدید است — در این مأموریت فقط مستند شد، نه تغییر.

## ۶) چرا بعضی روش‌ها غیرفعال / غیرقابل‌انتخاب‌اند؟

سه حالت «خاموش» — همه صادقانه، هرگز فیک:

1. **pref خاموش**: writing (`vocab_writing_prefs.enabled`) و speaking (`speaking_enabled`) — در همان یک اسکنِ صف، Facet پارک می‌شود (`store.listDueQueueWithCount`): نه grade، نه جریمه، نه دست‌کاری schedule؛ نشان «جنبهٔ نوشتن/گفتاری غیرفعال است» روی کارت می‌آید (runner: extraBadge).
2. **صوت مستقل ندارد**: speaking فقط با صوت مستقل واژه (DD-119 registry؛ `vocabWordAudioAvailable`) سرو می‌شود — صوت جمله/دیالوگ هرگز جایگزین نمی‌شود (resolve.ts:386-391).
3. **هنوز introduced نشده**: در Library، Facetِ وارد‌نشده تبِ «قالب آینده» با یادداشت صادقانه دارد؛ اصلاً تولیدشدنی نیست (نوشتن خاموش/گفتاری خاموش/بی‌صوت) → تب **disabled با دلیل** (`vocab-library-list.tsx:342-372`). Facetِ مرورنشده هرگز با این حالت‌ها قاطی نمی‌شود.

## ۷) انتخاب دستی در Preview در برابر انتخاب خودکار Scheduler در Session

|                  | Preview (Library)                                                                                                                                            | Session (/review/…)                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| انتخاب Facet     | **دستی** — کاربر هر کدام از ۶ تب را می‌زند                                                                                                                   | **خودکار** — ترتیب FSRS صف (بند ۲)                                                |
| اثر بر زمان‌بندی | **صفر** — preview mode هیچ POST نمی‌زند: rating به `/api/review/vocab` نمی‌رود، reveal heartbeat skip می‌شود، skip/deck فقط محلی (`runner: preview` شاخه‌ها) | rating واقعی → FSRS هر Facet به‌روز، revlog می‌نویسد، اشاره‌گر session جلو می‌رود |
| کارت رندرشده     | **همان runner واقعی** (نه شبیه‌ساز) با دادهٔ همان resolve لحظه‌ای (پروفایل FSRS خود کاربر + Registry کانجی)                                                  | همان runner در حالت عادی                                                          |
| ترتیب/اشاره‌گر   | session پین‌شدهٔ مرور را دستکاری نمی‌کند                                                                                                                     | session پین‌شدهٔ خودش (صف + position + revealed) در DB                            |

یعنی «چرا در Preview همهٔ روش‌ها را می‌بینم ولی در مرور نه؟» طبیعی است: Preview نمای آزمایشیِ همهٔ Facetهای ممکن است؛ Session فقط Facetهای موعددار را به ترتیب FSRS می‌آورد و Facetهای تازه هم به‌تدریج باز می‌شوند (بند ۴).

## ۸) نقشهٔ مسیر انتخاب (خلاصهٔ فنی)

```
submit(rating) → applyVocabSrsReview (FSRS آن Facet + قفل focus)
             → introducePendingFacets (≤۱ Facet تازه، شرط زنجیرهٔ تثبیت + prefها)
صف بعدی      → listDueQueueWithCount (یک اسکن: صفِ due + شمار واقعی + prefها)
             → buildVocabSrsQueue: due≤now → sort(due, focus) → cap 50
             → reconcileSession: صف پین‌شده + تازه‌ها؛ کارت جاری حفظ
رندر         → resolveVocabSrsCardWithContext (فرم شخصی‌سازی‌شده، cloze rotate با reps،
               intervalهای واقعی زیر دکمه‌ها) → runner (بدون shuffle)
میکس         → buildReviewAllQueue (سه دسته + schedulerPriority + dedupe + KIND_ORDER)
```

تنوع contextual: این Facet خودش بین **cloze ↔ situational** یکی‌درمیان (زوج/فردِ reps) و بین جمله‌های میزبانِ آموزش‌دیده round-robin می‌چرخد (`resolve.ts:contextualFor` — stir با word.id) — «از یک جملهٔ ثابت برای همهٔ مرورها» اجرا نمی‌شود.
