/**
 * HANASO — HANASO-PEDAGOGICAL-STANDARD v1.0.0 gates (institutional regression).
 *
 * The standard is not a PDF: it is enforced on every L2+ chapter. This battery
 * pins the machine-checkable core:
 *  - the chapter records the standard version it was built against;
 *  - every concept has ONE review identity (no fsrsItem shared by two stations);
 *  - every station belongs to exactly one mission/unit;
 *  - the real v3 chapter stays clean under all three.
 */
import { describe, expect, it } from 'vitest';
import { getChapter } from '@/modules/curriculum/content';
import { LEVELS_BY_CODE } from '@/modules/curriculum/content/levels';
import { validateChapter } from '@/modules/curriculum/validation';
import type { Chapter } from '@/modules/curriculum/types';

const fm = () => getChapter('first-meeting-01') as Chapter;

describe('HANASO-PEDAGOGICAL-STANDARD — machine gates', () => {
  it('the v3 chapter records the canonical standard version', () => {
    expect(fm().pedagogicalStandard).toEqual({ id: 'HANASO-PEDAGOGICAL-STANDARD', version: '1.0.0' });
  });

  it('the real chapter passes the three standard gates', () => {
    const violations = validateChapter(fm(), LEVELS_BY_CODE[fm().levelCode]!);
    expect(violations).toEqual([]);
  });

  it('STANDARD-VERSION rejects an L2+ chapter with no standard record', () => {
    const ch = structuredClone(fm());
    delete ch.pedagogicalStandard;
    const findings = validateChapter(ch, LEVELS_BY_CODE[ch.levelCode]!).filter(
      (v) => v.rule.startsWith('STANDARD-VERSION'),
    );
    expect(findings.length).toBe(1);
  });

  it('FSRS-UNIQUE rejects a review identity shared by two stations', () => {
    const ch = structuredClone(fm());
    const first = ch.stations.find((s) => s.fsrsItems.length > 0)!;
    const second = ch.stations.find((s) => s.slug !== first.slug && s.fsrsItems.length > 0)!;
    second.fsrsItems.push(first.fsrsItems[0]!);
    const findings = validateChapter(ch, LEVELS_BY_CODE[ch.levelCode]!).filter((v) =>
      v.rule.startsWith('FSRS-UNIQUE'),
    );
    expect(findings.length).toBeGreaterThan(0);
  });

  it('UNIT-COVERAGE rejects a station that belongs to no mission', () => {
    const ch = structuredClone(fm());
    const unit = ch.units![0]!;
    const removed = unit.stationSlugs.pop()!;
    expect(removed).toBeTruthy();
    const findings = validateChapter(ch, LEVELS_BY_CODE[ch.levelCode]!).filter((v) =>
      v.rule.startsWith('UNIT-COVERAGE'),
    );
    expect(findings.some((f) => f.message.includes(removed))).toBe(true);
  });

  it('every v3 station has exactly one home and one objective', () => {
    const ch = fm();
    const homes = new Map<string, number>();
    for (const u of ch.units ?? []) {
      for (const slug of u.stationSlugs) homes.set(slug, (homes.get(slug) ?? 0) + 1);
    }
    for (const st of ch.stations) {
      expect(homes.get(st.slug), `${st.slug} must belong to exactly one mission`).toBe(1);
      expect(st.objectiveCode, `${st.slug} must have one objectiveCode`).toBeTruthy();
    }
  });
});
