/**
 * HANASO — Chapter 01: kana foundation — THE 2026-12 REBUILD assembly.
 *
 * 32 stations (30 core + 2 optional) generated from the final authoring pack
 * (HANASO-CHAPTER-01-AND-01-PLUS-FINAL-AUTHORING-PACK) per the migration map
 * (review/final-migration-map.md):
 *   Section A (hiragana): orientation → vowels → K → S → review → T → N → ん →
 *     review → H → M → Y → R → W → long-vowel → sokuon → reading milestone.
 *   Section B (katakana): vowels → K → S → T → N → H → M → Y → R → W/ヲ →
 *     chōonpu → loanwords → combined reading milestone; optional pairs + drill.
 * Boundary contract: NO dakuten/handakuten/yōon/foreign-small anywhere in this
 * chapter (they live in kana-expansion-01) — machine-validated per station.
 * The chapter gate G1 (M-K1..M-K5, thresholds 0.90/0.80 from the L1 level
 * policy) is the assessment-page bank — never a walk station (DD-117).
 * Station/exercise data are GENERATED (see the stations/exercises file
 * headers); this file assembles the Chapter and owns the section grouping
 * (units[]) + the mastery bank + the weak-point remediation map.
 */
import type { Chapter } from '../types';
import { KANA_STATIONS } from './chapter-kana01.stations';
import { KANA_EXERCISES } from './chapter-kana01.exercises';

const KANA_SECTIONS: Chapter['units'] = [
  {
    /*
     * Section A (the two-section split): hiragana = the native script, one
     * complete phonetic foundation. The pedagogical boundary (not a
     * lesson-count split): every hiragana base glyph + the rules hiragana
     * words need within THIS chapter (long vowel, sokuon, ん), closed by the
     * real-world READING milestone that uses only taught material. Voiced and
     * compact forms are deliberately absent — they are taught as RULES in
     * kana-expansion-01 (the honest boundary contract).
     */
    slug: 'section-a-hiragana',
    titleFa: 'هیراگانا — خطِ بومی ژاپن',
    summaryFa:
      'با پایان این بخش صدای هر هیراگانای پایه را می‌شناسی و می‌خوانی؛ با ん، کشش واکه و مکث っ آشنا می‌شوی و پیام‌ها و واژه‌های سادهٔ هیراگانایی را می‌خوانی — تا اولین متن واقعی.',
    stationSlugs: [
      'stn-kana-01-orientation',
      'stn-kana-02-hira-vowels',
      'stn-kana-03-hira-ka',
      'stn-kana-04-hira-sa',
      'stn-kana-05-review-aks',
      'stn-kana-06-hira-ta',
      'stn-kana-07-hira-na',
      'stn-kana-08-hira-n',
      'stn-kana-09-review-tn',
      'stn-kana-10-hira-ha',
      'stn-kana-11-hira-ma',
      'stn-kana-12-hira-ya',
      'stn-kana-13-hira-ra',
      'stn-kana-14-hira-wa',
      'stn-kana-15-long-vowel',
      'stn-kana-16-sokuon',
      'stn-kana-17-hira-reading',
    ],
  },
  {
    /*
     * Section B: katakana + the two-script competence. Builds on section A
     * (mirror transfer), ends with the loanword reading milestone, then the
     * optional confusable-pairs and free-drill stations. The chapter gate
     * (assessment) follows this section.
     */
    slug: 'section-b-katakana',
    titleFa: 'کاتاکانا — خطِ جهان',
    summaryFa:
      'با پایان این بخش وام‌واژه‌ها، برندها و منوها را با کاتاکانا می‌خوانی، دو خط ژاپنی را از هم تشخیص می‌دهی و نام خودت را می‌نویسی — آمادهٔ اولین مکالمهٔ واقعی.',
    stationSlugs: [
      'stn-kana-18-kata-vowels',
      'stn-kana-19-kata-ka',
      'stn-kana-20-kata-sa',
      'stn-kana-21-kata-ta',
      'stn-kana-22-kata-na',
      'stn-kana-23-kata-ha',
      'stn-kana-24-kata-ma',
      'stn-kana-25-kata-ya',
      'stn-kana-26-kata-ra',
      'stn-kana-27-kata-wa',
      'stn-kana-28-choonpu',
      'stn-kana-29-loanwords',
      'stn-kana-30-reading',
      'stn-kana-31-pairs',
      'stn-kana-32-drill',
    ],
  },
];

export const CHAPTER_KANA_FOUNDATION: Chapter = {
  slug: 'kana-foundation-01',
  levelCode: 'L1',
  titleFa: 'فصل ۰۱ — مبانی نوشتار: هیراگانا و کاتاکانا',
  canDoFa:
    'در پایان این فصل هر دو خط پایهٔ کانای ژاپنی را می‌خوانی؛ واژه‌ها و پیام‌های سادهٔ واقعی را رمزگشایی می‌کنی و نوشته‌های کافه و تابلوهای ژاپنی از حالا برایت معنا پیدا می‌کنند.',
  summaryFa:
    'مسیر کامل کانا برای مبتدی مطلق در دو بخش: هیراگانا (خط بومی) و کاتاکانا (خط وام‌واژه‌ها) — ۳۰ ایستگاه اصلی، ۹۲ شکل پایه، دو ایستگاه خواندنِ واقعی، دو ایستگاه تمرین اختیاری و گیت فهم در پایان.',
  dialogueSlug: 'kana-welcome-01',
  orderInLevel: 1,
  estMinutes: 348,
  estLoad: 'medium',
  bandArc: 'kana-foundation',
  sceneFa:
    'قبل از اولین مکالمهٔ ژاپنی‌ات، الفبایش را می‌آموزی: هیراگانا (خط بومی) و کاتاکانا (خط وام‌واژه‌ها). هر ایستگاه چند صدا و چند شکل تازه باز می‌کند — و همان لحظه واژه‌های واقعی که می‌توانی بخوانی.',
  words: [],
  grammar: [],
  expressions: [],
  stations: KANA_STATIONS,
  exercises: Object.fromEntries(KANA_EXERCISES.map((e) => [e.id, e])),
  mastery: {
    // M-K1..M-K5 profile (DD-120 / thresholds.json — kana gate 0.90/0.80 lives
    // in the L1 level policy, never here). Weights are HANASO-proposed v1 data
    // (no KB source fixes kana measure weights — flagged for owner calibration
    // via OQ-052).
    weights: { M1: 0.3, M2: 0.25, M3: 0.2, M4: 0.15, M5: 0.1 },
    measureLabelsFa: {
      M1: 'بازشناسی (از شکل به صدا)',
      M2: 'فراخوانی (از صدا به شکل)',
      M3: 'رمزگشایی واژهٔ تازه',
      M4: 'تمایز جفت‌های شبیه',
      // TASK-HANASO-25 (BUG-001): M5's bank items are kana-listening items
      // that discriminate cross-script SOUNDS (katakana targets vs
      // sound-distinct distractors) — the label states what is measured.
      M5: 'تمایز شنیداری دو خط کانا',
    },
    // 2026-12 rebuild remediation map: M1/M2/M4 → the confusable-pairs
    // station, M3 → the real-world reading milestone, M5 → the free drill
    // (its listening rounds discriminate the two scripts by ear).
    weakPointMap: {
      M1: ['stn-kana-31-pairs'],
      M2: ['stn-kana-31-pairs'],
      M3: ['stn-kana-30-reading'],
      M4: ['stn-kana-31-pairs'],
      M5: ['stn-kana-32-drill'],
    },
  },
  units: KANA_SECTIONS,
};
