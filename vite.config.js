import { defineConfig } from 'vite';

export default defineConfig({
  test: {
    environment: 'happy-dom',
    include: ['**/*.test.js'],
    globals: true,
  },
});
