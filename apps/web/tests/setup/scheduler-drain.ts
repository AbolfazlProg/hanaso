/**
 * HANASO — the react-dom scheduler teardown drain (final-quality CP-8).
 *
 * THE RACE (pre-existing, observed on CI and locally long before this
 * mission, ~half of the full-suite runs): react-dom's concurrent scheduler
 * queues a follow-up task (`performWorkUntilDeadline` via setImmediate /
 * MessageChannel) for pending commit work. When a jsdom component test file
 * ends BEFORE that task fires, vitest tears the jsdom environment down and
 * the late callback throws `ReferenceError: window is not defined` — an
 * UNHANDLED error that fails the entire run while every test itself passed.
 *
 * THE FIX (honest — no `dangerouslyIgnoreUnhandledErrors`): drain the event
 * loop's macrotask queues (both setImmediate and setTimeout rounds) while
 * the environment is still alive, so the scheduler finishes quietly before
 * teardown. Registered per test file via vitest's setupFiles (the hook runs
 * after each file's tests, inside that file's environment).
 */
import { afterAll } from 'vitest';

afterAll(async () => {
  const immediate = (resolve: () => void) => {
    if (typeof setImmediate === 'function') setImmediate(resolve);
    else setTimeout(resolve, 0);
  };
  // a few alternating rounds — each pending scheduler beat gets its turn
  for (let i = 0; i < 3; i += 1) {
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    await new Promise<void>(immediate);
  }
});
