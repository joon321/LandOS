import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    clearMocks: true,
    passWithNoTests: true,
    projects: ['apps/*/vitest.config.ts', 'packages/*/vitest.config.ts'],
  },
});
