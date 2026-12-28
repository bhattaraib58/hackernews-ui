import process from 'node:process';
import { defineConfig } from '@playwright/test';
import { loadEnv } from 'vite';

const output = 'node_modules/.cache/playwright-dist';
const host = '127.0.0.1';
const env = loadEnv('development', process.cwd(), '');
const port = process.env.PLAYWRIGHT_PORT || env.PLAYWRIGHT_PORT || '5199';
const apiBaseUrl = 'https://hacker-news.firebaseio.com/v0/';
const baseURL = `http://${host}:${port}`;

export default defineConfig({
  testDir: './e2e',
  use: { baseURL },
  webServer: {
    command: `vite build --outDir ${output} && vite preview --outDir ${output} --host ${host} --port ${port} --strictPort`,
    url: baseURL,
    env: { VITE_API_BASE_URL: apiBaseUrl },
    reuseExistingServer: !process.env.CI
  }
});
