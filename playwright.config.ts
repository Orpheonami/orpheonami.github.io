import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4321/Orpheonami-Web/';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // The CI container has one CPU, but Playwright counts every core of its host.
  ...(process.env.CI ? { workers: 1 } : {}),
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL,
    browserName: 'chromium',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'pnpm preview --host 127.0.0.1 --port 4321 --strictPort',
    url: `${baseURL}en/`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
