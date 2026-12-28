/**
 * HANASO — EQA waivers for bundled chapters (TASK-LEARNING-04 + ENGINE-REFORM 2026-11-22).
 *
 * A waiver is an EXPLICIT, issue-linked, dated registration of a KNOWN pedagogical
 * violation in shipped content that is scheduled to be fixed in a later content
 * mission. It keeps CI green while making it impossible to add NEW violations
 * silently: every waived finding is printed in every EQA report, and a waiver
 * whose finding no longer exists is itself an error (no waiver rot).
 *
 * THE 2026-12 KANA REBUILD closed the register: the staged-teaching debt of
 * issue #158 (54 waivers over the old kana stations — future-glyph previews,
 * unregistered kanji, worked-model and first-engage gaps) was fixed by
 * rebuilding both kana chapters against the boundary contract. Every kana
 * waiver retired with the mission; the register is now EMPTY and the EQA
 * gates hold the rebuilt chapters to the zero-waiver standard (any new
 * finding fails CI with nothing to hide behind).
 */
import type { EqaWaiver } from '../eqa/waivers';

/* N5-LESSON-02-INTEGRATION 2026-12 — the one live waiver (issue #330): the
 * kana-expansion dakuten hostword かぞく collides by-reading with lesson-02's
 * registered 家族（かぞく）. The kana exercise tests the ぞ DAKUTEN (audio-backed),
 * never the word's meaning — the Persian gloss rides the card. The kana
 * hostword rebuild (a non-colliding ぞ word + regenerated audio) retires it. */
export const EQA_WAIVERS: EqaWaiver[] = [
  {
    key: 'EQA-8:stn-kxp-02-dakuten-rule:word-untaught',
    issue: 330,
    reason:
      'واژهٔ かぞく در ایستگاه داکوتنِ بسطِ کانا فقط وسیلهٔ صوتی/نوشتاریِ آموزش ゛ است؛ معنای آن هرگز سنجیده نمی‌شود و گلاس فارسی روی کارت هست. ثبت این واژه در واژگان درس ۲ (家族، نوبت مکالمهٔ ごかぞく) آن را به یافتهٔ R3 تبدیل کرد. تعویض واژهٔ میزبان به ぞう نیاز به صدای تازه دارد.',
    resolvedBy: 'TASK-HANASO-KANAHOSTWORD330',
    registeredAt: '2026-12-28',
    chapter: 'kana-expansion-01',
  },
];
