import process from 'node:process';
import react from '@vitejs/plugin-react';
import { loadEnv, transformWithOxc } from 'vite';
import { defineConfig } from 'vitest/config';

// Component files use .js alongside their index.js and CSS modules.
const componentJsx = {
  name: 'component-jsx',
  enforce: 'pre',
  transform(code, id) {
    if (/\/src\/.*\.js$/.test(id)) {
      return transformWithOxc(code, id, { lang: 'jsx' });
    }

    return;
  }
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    plugins: [componentJsx, react()],
    optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
    resolve: { tsconfigPaths: true },
    server: { port: Number(env.VITE_PORT) || 5173, strictPort: true },
    build: { outDir: 'build' },
    test: {
      include: ['src/**/*.test.js'],
      environment: 'happy-dom',
      env: { VITE_API_BASE_URL: '', VITE_PORT: '5173' },
      setupFiles: ['./src/setupTests.js'],
      coverage: {
        thresholds: { lines: 80, functions: 80, statements: 80, branches: 70 },
        include: ['src/**/*.js'],
        exclude: ['src/index.js', 'src/setupTests.js', 'src/**/*.test.js']
      }
    }
  };
});
