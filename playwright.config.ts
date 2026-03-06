import { defineConfig, devices } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';
import dotenv from 'dotenv';

const testEnv = process.env.TEST_ENV ?? 'dev'; // dev | qa | stage
const envFile = path.resolve(process.cwd(), `.env.${testEnv}`);

if (fs.existsSync(envFile)) {
  dotenv.config({ path: envFile });
} else {
  const fallback = path.resolve(process.cwd(), `.env`);
  if (fs.existsSync(fallback)) dotenv.config({ path: fallback });
}

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests/specs',
  fullyParallel: true,

  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['allure-playwright', { outputFolder: 'allure-results', detail: true, suiteTitle: false }],
  ],

  use: {
    baseURL,
    headless: true,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  webServer: testEnv === 'dev'
    ? {
        command: 'npm run dev',
        url: baseURL,
        reuseExistingServer: !isCI,
        timeout: 120_000,
      }
    : undefined,

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
    //{ name: 'mobile', use: { ...devices['iPhone 13'] } },
  ],
});
