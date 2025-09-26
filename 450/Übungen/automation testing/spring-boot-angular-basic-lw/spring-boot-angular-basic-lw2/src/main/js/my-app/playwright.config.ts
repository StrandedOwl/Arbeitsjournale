import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:4200',
    headless: false,
    trace: 'on-first-retry',
    channel: 'chrome',
  },
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:4200',
    timeout: 120000,
    reuseExistingServer: true,
  },
});
