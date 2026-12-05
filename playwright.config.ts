import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';

import { API_URL, APP_PORT, APP_URL } from './e2e/support/urls.constants';

const config: PlaywrightTestConfig = defineConfig({
    testDir: './e2e',
    globalSetup: './e2e/global-setup.ts',
    // The backend limits requests per IP, which every test shares.
    workers: 1,
    reporter: 'list',
    timeout: 60_000,
    expect: { timeout: 10_000 },
    use: {
        ...devices['Desktop Chrome'],
        // The Chrome installed in the system, so no browser is downloaded.
        channel: 'chrome',
        baseURL: APP_URL,
        locale: 'en-US',
        trace: 'retain-on-failure',
    },
    // Its own port, so it never touches a development server that is already running.
    webServer: {
        command: `bun run dev --port ${APP_PORT} --strictPort`,
        url: APP_URL,
        // biome-ignore lint/style/useNamingConvention: names of environment variables.
        env: { API_URL, SITE_URL: APP_URL },
        reuseExistingServer: false,
        timeout: 120_000,
    },
});

export default config;
