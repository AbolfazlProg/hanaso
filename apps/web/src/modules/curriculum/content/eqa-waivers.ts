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

/* MISSION-5 2026-12-31 — the lesson-2 waiver (issue #330,
 * EQA-8:stn-kxp-02-dakuten-rule:word-untaught) is RETIRED: it existed only because the
 * failed lesson-2 draft registered 家族（かぞく） as lesson-2 vocabulary, which turned the
 * kana-expansion dakuten hostword かぞく into an R3 «word-untaught» finding. Chapter 2A
 * (the booklet's lesson 2, first half) does not register 家族 — it belongs to chapter 2B.
 * With no finding left to waive, the waiver-hygiene rule (waivers cannot rot) requires its
 * removal. If chapter 2B registers 家族 again and the R3 finding returns, register a fresh
 * waiver with its own issue or rebuild the kana hostword (TASK-HANASO-KANAHOSTWORD330). */
/* MISSION-6 2027-01-01 — the redesign of lesson 2 registers 家族（かぞく） again (the booklet's
 * lesson-2 vocabulary item 32, taught at stn-l02-15-vocab-my-family), so the R3 finding the note above
 * anticipated returns in the kana-expansion chapter. Registered with its own issue; the fix is the
 * kana host-word rebuild, not a content shortcut in lesson 2. */
export const EQA_WAIVERS: EqaWaiver[] = [
  {
    key: 'EQA-8:stn-kxp-02-dakuten-rule:word-untaught',
    issue: 345,
    reason:
      'واژهٔ میزبانِ داکوتنِ فصل گسترش کانا (かぞく) اکنون واژهٔ درس ۲ است و نخست در stn-l02-15-vocab-my-family تدریس می‌شود؛ ایستگاه dakuten پیش از آن از かぞく به‌عنوان واژهٔ میزبان استفاده می‌کند. تا بازسازی واژهٔ میزبان (TASK-HANASO-KANAHOSTWORD330) پذیرفته است.',
    resolvedBy: 'TASK-HANASO-KANAHOSTWORD330',
    registeredAt: '2027-01-01',
    chapter: 'kana-expansion-01',
  },
];
