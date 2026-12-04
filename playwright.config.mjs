import { defineConfig, devices } from '@playwright/test';
import { validateTestDatabase } from './lib/testDatabase.mjs';

const integration = process.env.E2E_REAL_DB === '1';
const database = integration ? validateTestDatabase(process.env.E2E_DATABASE_URL) : 'postgresql://unused:unused@127.0.0.1:1/unused';

export default defineConfig({
  testDir: './__tests__',
  testMatch: integration ? '**/integration.spec.js' : '**/*.spec.js',
  testIgnore: integration ? [] : '**/integration.spec.js',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:3100', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  webServer: {
    command: 'npm run build && npm run start -- --hostname 127.0.0.1 --port 3100',
    url: 'http://127.0.0.1:3100',
    timeout: 600_000,
    reuseExistingServer: false,
    env: { DATABASE_URL: database, JWT_SECRET: 'horror-map-local-test-secret-not-for-production', HORROR_E2E_LOCAL_DB: '1' }
  }
});
