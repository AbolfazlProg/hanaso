/**
 * HANASO — Chapter 01-Expansion: kana expansion — THE 2026-12 REBUILD assembly.
 *
 * «بسط کانا» — the expansion chapter that completes the kana SYSTEM as RULES
 * plus their derived glyph banks:
 *   Section A (hiragana expansion): readiness → the dakuten RULE (once) →
 *     ga/za/da/ba/pa rows → voiced review → yōon rule + kya/sha → cha/nya →
 *     hya/mya/rya → yōon review.
 *   Section B (katakana expansion): ga/za → da/ba → pa → yōon katakana
 *     (kya/sha/cha → nya/hya/mya/rya) → foreign combinations → reading → the
 *     final real-world mission; optional rare-orthography + drill.
 * Owns the marks: dakuten ゛ (kxp-02), handakuten ゜ (kxp-07), yōon ゃゅょ
 * (kxp-09), foreign-small ァィゥェ (kxp-24). The 71 rehomed future-form
 * questions from chapter 01 joined their rows here. FSRS: every derived glyph
 * has an enrolled identity (kn-rec-<glyph>) + its discrimination card at its
 * introducing station.
 * Level: L1 (orderInLevel 2), prerequisite = kana-foundation-01 (CHAPTER-CHAIN).
 */
import type { Chapter } from '../types';
import { KXP_STATIONS } from './chapter-kana-expansion.stations';
import { KXP_EXERCISES, KXP_MASTERY_EXERCISES } from './chapter-kana-expansion.exercises';

export const CHAPTER_KANA_EXPANSION: Chapter = {
  slug: 'kana-expansion-01',
  levelCode: 'L1',
  titleFa: 'فصل ۰۱+ — بسطِ نوشتار: داکوتن، هان‌داکوتن و یُوئون',
  canDoFa:
    'در پایان این فصل نظام کاملِ کانای ژاپنی را می‌خوانی: واک‌دارها (が・ザ)، پ‌دارها (ぱ・パ) و فشرده‌ها (きゃ・キャ) — و واژه‌های واقعیِ هر دو خط با همهٔ نشانه‌ها.',
  summaryFa:
    'بسطِ نظام کانا: ۲۶ ایستگاه اصلی، ۹۲ کارتِ تازه (ردیف‌های واک‌دار، پ‌دار و فشرده در هر دو خط)، قاعده‌ها این‌جا صریح تدریس می‌شوند، جفت‌های کمینه با شکل‌های آموخته، ایستگاه خواندنِ واقعی و مأموریت پایانی — به‌همراه دو ایستگاه اختیاری.',
  dialogueSlug: 'kana-expansion-01',
  orderInLevel: 2,
  estMinutes: 278,
  estLoad: 'medium',
  bandArc: 'kana-expansion',
  sceneFa:
    'کافهٔ یامادا، یک هفته بعد. میکی منوی تازهٔ کافه را نشان می‌دهد: واژه‌های واک‌دار و کاناهای کوچک. سورا تابلوی نانوایی محله را می‌خواند — حالا همه‌چیز خواندنی است.',
  words: [],
  grammar: [],
  expressions: [],
  stations: KXP_STATIONS,
  exercises: Object.fromEntries([...KXP_EXERCISES, ...KXP_MASTERY_EXERCISES].map((e) => [e.id, e])),
  mastery: {
    weights: { M1: 0.3, M2: 0.25, M3: 0.2, M4: 0.15, M5: 0.1 },
    measureLabelsFa: {
      M1: 'بازشناسی نشانه‌دار (از شکل به صدا)',
      M2: 'فراخوانی نشانه‌دار (از صدا به شکل)',
      M3: 'رمزگشایی واژهٔ نشانه‌دار',
      M4: 'تمایز جفت‌های نشانه/اندازه',
      M5: 'تمایز شنیداری واژه‌های نشانه‌دار',
    },
    // 2026-12 rebuild remediation map: M1/M2 → the two mid-chapter reviews,
    // M3 → the reading milestone, M4 → the rare-orthography station, M5 → the
    // free drill (listening discrimination of the marked forms).
    weakPointMap: {
      M1: ['stn-kxp-08-review-voiced'],
      M2: ['stn-kxp-13-review-yoon'],
      M3: ['stn-kxp-25-reading'],
      M4: ['stn-kxp-27-rare'],
      M5: ['stn-kxp-28-drill'],
    },
  },
  units: [
    {
      slug: 'section-a-hira-expansion',
      titleFa: 'بسط هیراگانا — واک‌دار، پ‌دار و فشرده',
      summaryFa:
        'قاعدهٔ داکوتن را یک‌بار می‌آموزی و ردیف‌های が・ざ・だ・ば・ぱ را می‌خوانی؛ بعد قاعدهٔ یُوئون و بسته‌های きゃ・しゃ・ちゃ・にゃ・ひゃ・みゃ・りゃ — با جفت‌های کمینهٔ شکل‌های آموخته.',
      stationSlugs: [
        'stn-kxp-01-readiness',
        'stn-kxp-02-dakuten-rule',
        'stn-kxp-03-hira-ga',
        'stn-kxp-04-hira-za',
        'stn-kxp-05-hira-da',
        'stn-kxp-06-hira-ba',
        'stn-kxp-07-hira-pa',
        'stn-kxp-08-review-voiced',
        'stn-kxp-09-yoon-ks',
        'stn-kxp-10-yoon-tn',
        'stn-kxp-11-yoon-hm',
        'stn-kxp-12-yoon-r',
        'stn-kxp-13-review-yoon',
      ],
    },
    {
      slug: 'section-b-kata-expansion',
      titleFa: 'بسط کاتاکانا — وام‌واژه‌ها با نشانه‌ها',
      summaryFa:
        'همان قواعد در خط کاتاکانا: ردیف‌های ガ・ザ・ダ・バ・パ و بسته‌های یُوئون کاتاکانا — بعد ترکیب‌های خارجی (ファ・ティ・ヴ) و خواندنِ واقعی با نظام کامل، تا مأموریت پایانی.',
      stationSlugs: [
        'stn-kxp-14-kata-ga',
        'stn-kxp-15-kata-za',
        'stn-kxp-16-kata-da',
        'stn-kxp-17-kata-ba',
        'stn-kxp-18-kata-pa',
        'stn-kxp-19-yoon-kya-sha',
        'stn-kxp-20-yoon-shu-cho',
        'stn-kxp-21-yoon-nya',
        'stn-kxp-22-yoon-hya',
        'stn-kxp-23-yoon-mya-rya',
        'stn-kxp-24-foreign',
        'stn-kxp-25-reading',
        'stn-kxp-26-final-task',
        'stn-kxp-27-rare',
        'stn-kxp-28-drill',
      ],
    },
  ],
  prerequisiteChapterSlug: 'kana-foundation-01',
};
