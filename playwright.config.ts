import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: '"C:\\Program Files\\nodejs\\node.exe" ./node_modules/vite/bin/vite.js preview --port 4173',
    port: 4173,
    reuseExistingServer: true,
    timeout: 15000,
  },
});
