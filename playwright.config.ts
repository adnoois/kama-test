import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests against a running app with a Supabase test project.
 * Required: E2E_BASE_URL, E2E_EMAIL, E2E_PASSWORD (staff account without 2FA).
 */
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  use: { baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:3000', locale: 'de-AT', timezoneId: 'Europe/Vienna', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
