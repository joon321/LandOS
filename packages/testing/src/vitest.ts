import { defineConfig } from 'vitest/config';

export const createVitestConfig = () =>
  defineConfig({
    test: {
      clearMocks: true,
      coverage: { reporter: ['text', 'html'] },
    },
  });
