/**
 * POST-RELEASE CP16 — the scene-intro fold law (the lesson-start
 * conversation explanation).
 *
 * The owner's order under test:
 *  - a SHORT scene renders whole — no fold button, no ellipsis;
 *  - a LONG scene folds at the LAST sentence boundary inside the window —
 *    the summary is a complete sentence (+ the honest ellipsis), never a
 *    mid-word cut;
 *  - a long scene with NO sentence end inside the window falls back to the
 *    last SPACE (never mid-word);
 *  - the full text is NEVER deleted — the fold only chooses what renders
 *    collapsed; «نمایش بیشتر» brings the whole text back.
 */
import { describe, expect, it } from 'vitest';
import { SCENE_FOLD_THRESHOLD, sceneIntroSummary } from '@/components/curriculum/scene-intro';

describe('CP16 — the scene-intro fold law', () => {
  it('a short scene renders whole (no fold, no ellipsis)', () => {
    const short = 'در یک کافهٔ صبحگاهی، میکی و یامادا برای اولین بار همدیگر را می‌بینند.';
    expect(short.length).toBeLessThanOrEqual(SCENE_FOLD_THRESHOLD);
    expect(sceneIntroSummary(short)).toEqual({ summary: null, foldable: false });
  });

  it('a scene exactly at the threshold renders whole', () => {
    const exact = 'م'.repeat(SCENE_FOLD_THRESHOLD);
    expect(sceneIntroSummary(exact)).toEqual({ summary: null, foldable: false });
  });

  it('a long scene folds at the LAST sentence end inside the window', () => {
    const long = [
      'در یک کافهٔ صبحگاهی، میکی و یامادا برای اولین بار همدیگر را می‌بینند.',
      'این اولین گفتگوی آن‌هاست و هر دو مؤدبانه سلام می‌کنند.',
      'سپس سورا هم به گفتگو اضافه می‌شود و معرفی‌ها ادامه پیدا می‌کند تا اینکه به آلی می‌رسند.',
    ].join(' ');
    expect(long.length).toBeGreaterThan(SCENE_FOLD_THRESHOLD);
    const { summary, foldable } = sceneIntroSummary(long);
    expect(foldable).toBe(true);
    expect(summary).not.toBeNull();
    /* the cut is a COMPLETE sentence — it ends with the sentence mark, then the ellipsis */
    expect(summary!.endsWith('…')).toBe(true);
    expect(summary!.slice(0, -1).endsWith('.')).toBe(true);
    /* the summary is a strict prefix of the honest text (nothing invented) */
    expect(long.startsWith(summary!.slice(0, -1))).toBe(true);
    /* the summary is genuinely SHORT (≤ threshold + the ellipsis) */
    expect(summary!.length).toBeLessThanOrEqual(SCENE_FOLD_THRESHOLD + 1);
  });

  it('no sentence end inside the window → the last SPACE (never mid-word)', () => {
    /* one giant word run with spaces, no sentence marks */
    const long =
      'این یک متن بسیار طولانی است که هیچ نقطه‌گذاری درون پنجرهٔ برش ندارد و باید در فاصلهٔ بین واژه‌ها برش بخورد تا هیچ واژه‌ای نصف نشود و این ادامه دارد و ادامه دارد و ادامه دارد تا از آستانه عبور کند';
    const { summary, foldable } = sceneIntroSummary(long);
    expect(foldable).toBe(true);
    expect(summary).not.toBeNull();
    /* the char before the ellipsis is a word boundary or a full word */
    expect(summary!.endsWith('…')).toBe(true);
    const cut = summary!.slice(0, -1);
    expect(long.startsWith(cut)).toBe(true);
    /* the next char after the cut is a space (a word was not cut in half) */
    expect(long[cut.length]).toBe(' ');
  });

  it('the fold NEVER deletes: the full text rides the same component (one tap)', () => {
    /* the fold law only produces the COLLAPSED view; the expanded view is
     * the original string untouched (SceneIntro renders bodyFa when
     * expanded — pinned by the component's behavior contract). */
    const long = 'جملهٔ اول اینجا تمام می‌شود.'.repeat(20);
    const { summary } = sceneIntroSummary(long);
    expect(summary!.length).toBeLessThan(long.length); /* it folds… */
    /* …and the original is the expand target (prefix honest, rest intact) */
    expect(long.startsWith(summary!.slice(0, -1))).toBe(true);
  });

  it('whitespace is trimmed — the fold never leads or trails with blank space', () => {
    const long = `  ${'جملهٔ اول اینجا تمام می‌شود.'.repeat(20)}  `;
    const { summary } = sceneIntroSummary(long);
    expect(summary).not.toBeNull();
    expect(summary!.startsWith(' ')).toBe(false);
  });
});
