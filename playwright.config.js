import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 30000,

  use: {
    headless: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],

  reporter: [['html', { open: 'never' }]],
});