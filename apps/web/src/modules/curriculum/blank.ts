/**
 * HANASO — one blank glyph everywhere the learner reads a cloze
 * (LEARNER-QA L3-0041, 2026-12).
 *
 * Authors write blanks as `__`, `___` or `＿`; the exercise session and the
 * mastery gate rendered whatever the author typed, so one station showed
 * «しごと__ しりょう», «わたしの __です。」 and «＿＿ラジです。」 side by side.
 * Display-level only: grading, redaction and cloze detection keep reading the
 * authored strings (`/__|＿/`), nothing in the data changes.
 */
export const BLANK = '＿＿';

/** Every blank run (`__`, `___`, `＿`, `＿＿`) becomes the one blank. */
export function displayBlank(text: string): string {
  return text.replace(/_{2,}|＿+/g, BLANK);
}
