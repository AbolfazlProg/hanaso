/**
 * HANASO — Chapter 02 station map (public module path).
 *
 * The v3 map lives in `chapter-fm01.v3.stations.ts`; this module keeps the
 * historical import path stable for tests and tooling. The legacy 23-station map
 * remains in `chapter-fm01.stations.legacy.ts` for audit/rollback only.
 */
export { FM01_V3_STATIONS as FM01_STATIONS } from './chapter-fm01.v3.stations';
