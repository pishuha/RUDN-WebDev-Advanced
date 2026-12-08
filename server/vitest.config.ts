import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    env: {
      DATABASE_URL: 'postgres://localhost:5432/kanban',
    },
    setupFiles: ['./tests/setup.ts'],
  },
});
