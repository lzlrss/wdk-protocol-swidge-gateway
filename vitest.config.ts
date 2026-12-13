// Runner-environment diagnostics (non-fatal, see scripts/ci-probe.mjs).
import './scripts/ci-probe.mjs'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.ts', 'tests/**/*.int.test.ts'],
  },
})
