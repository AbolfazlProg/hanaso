/**
 * HANASO — Chapter 02 v3 exercise bank (the complete bank).
 *
 * Assembled from three authored parts. This is the ONLY exercise bank the
 * chapter registry uses; the legacy 97-item bank remains available as the
 * historical source for audit/rollback but is not wired into the chapter.
 */
import type { Exercise } from '../types';
import { FM01_V3_EXERCISES_PART1 } from './chapter-fm01.v3.ex1';
import { FM01_V3_EXERCISES_PART2 } from './chapter-fm01.v3.ex2';
import { FM01_V3_EXERCISES_PART3 } from './chapter-fm01.v3.ex3';

export const FM01_V3_EXERCISES: Exercise[] = [
  ...FM01_V3_EXERCISES_PART1,
  ...FM01_V3_EXERCISES_PART2,
  ...FM01_V3_EXERCISES_PART3,
];

export default FM01_V3_EXERCISES;
