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

export const EQA_WAIVERS: EqaWaiver[] = [];
