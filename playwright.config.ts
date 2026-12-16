import { defineConfig, devices } from '@playwright/test';

const PORT = 3220;

export default defineConfig({
  testDir: './test/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}`, trace: 'on-first-retry' },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'phone', use: devices['Pixel 7'] },
  ],
  webServer: {
    command: 'npm run build && npm run start',
    port: PORT,
    env: { PORT: String(PORT), NUXT_API_URL: process.env.NUXT_API_URL ?? '' },
    reuseExistingServer: !process.env.CI,
  },
});
