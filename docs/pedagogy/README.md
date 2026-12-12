# HANASO — مرجع استاندارد آموزشی (نسخهٔ رسمی)

این پوشه محل **canonical** استاندارد طراحی آموزشی HANASO و قالب‌های بازتولید آن است.

## نسخهٔ معتبر

| مورد | مقدار |
|---|---|
| شناسه | `HANASO-PEDAGOGICAL-STANDARD` |
| نسخه | `1.0.0` |
| سند اصلی | [`HANASO-PEDAGOGICAL-STANDARD.md`](./HANASO-PEDAGOGICAL-STANDARD.md) |
| وضعیت | معتبر — مرجع تک‌نسخه‌ای |

**قاعده:** هیچ سند دیگری نسخهٔ موازی یا متناقضی از این استاندارد نیست. مستندات دیگر (راهنمای نویسنده، Content Studio، QA، Issueها) فقط به این فایل ارجاع می‌دهند. اگر استاندارد تغییر کند، نسخهٔ جدید در همین پوشه با شمارهٔ جدید و دلیل ثبت می‌شود.

## قالب‌های قابل استفادهٔ مجدد

| قالب | کاربرد |
|---|---|
| [`templates/chapter-blueprint.md`](./templates/chapter-blueprint.md) | شناسنامهٔ فصل، Can-do، Not-goals، نقشهٔ دانش |
| [`templates/station-map.md`](./templates/station-map.md) | نقشهٔ ایستگاه‌ها، ترتیب، پیش‌نیاز، نوع، زمان |
| [`templates/slide-blueprint.md`](./templates/slide-blueprint.md) | قالب یک اسلاید (یک هدف در هر اسلاید) |
| [`templates/question-blueprint.md`](./templates/question-blueprint.md) | قالب یک سؤال، گزینه‌ها، Hint/Feedback و `assessesConcepts` |
| [`templates/coverage-matrix.md`](./templates/coverage-matrix.md) | ماتریس پوشش آموزش/تمرین/بازیابی/انتقال/ارزیابی |

## فرایند تولید فصل

[`CONTENT-AUTHORING-WORKFLOW.md`](./CONTENT-AUTHORING-WORKFLOW.md) مسیر الزامی هشت‌گامی را تعیین می‌کند:

1. خواندن این استاندارد؛
2. تعریف اهداف قابل‌سنجش فصل؛
3. نقشهٔ دانش و پیش‌نیازها؛
4. تعیین نوع هر ایستگاه؛
5. استفاده از قالب تخصصی همان نوع درس؛
6. ماتریس پوشش آموزشی و ارزیابی؛
7. کنترل محتوای تولیدی با استاندارد؛
8. Export و Validation رسمی.

## اتصال به کد و ابزارها

- هر فصل در `Chapter.pedagogicalStandard` نسخهٔ استاندارد را ثبت می‌کند. Gate `STANDARD-VERSION` برای فصل‌های L2+ این فیلد را الزامی می‌کند.
- `validateChapter` علاوه بر قواعد محتوایی، این موارد را هم می‌سنجد:
  - `STANDARD-VERSION` — ثبت نسخهٔ استاندارد؛
  - `FSRS-UNIQUE` — یک هویت مرور برای هر مفهوم، بدون استفادهٔ تکراری `fsrsItem`؛
  - `UNIT-COVERAGE` — هر ایستگاه دقیقاً در یک مأموریت/بخش.
- ابزار Content Studio (`extract-chapter` / `generate-pack` / `validate-pack`) باید بعد از عبور از این استاندارد اجرا شود؛ خروجی Digest فقط از ابزار رسمی تولید می‌شود.
- QA انسانی زبان ژاپنی/فارسی و آزمون زبان‌آموز مبتدی جایگزین‌پذیر نیست؛ Validator فقط بخش ماشین‌پذیر را می‌بندد.

## روند تغییر استاندارد

1. نیاز یا شواهد (بازخورد زبان‌آموز، Audit، Issue) ثبت می‌شود.
2. تغییر در همین سند با نسخهٔ جدید (patch/minor/major) و دلیل در بخش تغییرات ثبت می‌شود.
3. قالب‌ها و Validatorهای مرتبط هم‌زمان به‌روز می‌شوند.
4. فصل‌های موجود با نسخهٔ قدیمی در `chapter.pedagogicalStandard` باقی می‌مانند تا بازطراحی شوند؛ نسخهٔ جدید برای فصل‌های تازه الزامی است.
