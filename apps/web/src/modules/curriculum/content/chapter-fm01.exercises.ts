/**
 * HANASO — Chapter 02 exercise bank (public module path).
 *
 * The v3 bank lives in `chapter-fm01.v3.exercises.ts`; this module keeps the
 * historical import path stable for tests and tooling. The legacy 97-item bank
 * remains in `chapter-fm01.exercises.legacy.ts` for audit/rollback only.
 */
export { FM01_V3_EXERCISES as FM01_EXERCISES } from './chapter-fm01.v3.exercises';
