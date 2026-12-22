import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    // KANA-REVIEW-V9: the CI runner (4GB) OOMed a worker during the unit
    // run ('Ineffective mark-compacts'). Capped parallelism (2 workers) +
    // a hard per-worker VM memory ceiling keeps the peak flat without
    // re-sequencing tests. vitest 5 shape: pool/maxWorkers/vmMemoryLimit.
    pool: 'forks',
    maxWorkers: 2,
    vmMemoryLimit: 2560,
    // .tsx (component markup via react-dom/server) added in TASK-M0-09
    include: ['tests/**/*.test.ts', 'tests/**/*.spec.ts', 'tests/**/*.test.tsx', 'db/tests/**/*.spec.ts'],
    // real-PostgreSQL suite lives in tests/integration-pg (own config: pnpm test:integration)
    exclude: ['tests/integration-pg/**', 'node_modules/**', '.next/**'],
    // The unit suite runs the DEV-ONLY in-memory repositories: neutralize any ambient
    // DATABASE_URL (sandbox/CI leftovers must not flip the store switch).
    env: { DATABASE_URL: '' },
    // CP-8: drain react-dom's scheduler before each file's environment tears
    // down (the pre-existing «window is not defined» unhandled-error flake).
    setupFiles: ['tests/setup/scheduler-drain.ts'],
  },
});
