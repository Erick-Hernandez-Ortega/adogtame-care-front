import { paraglideVitePlugin } from '@inlang/paraglide-js';
import viteReact from '@vitejs/plugin-react';
import { defineConfig, type ViteUserConfig } from 'vitest/config';

import { PARAGLIDE_OPTIONS } from './paraglide.config.ts';

// Separate from vite.config.ts so tests do not need the application environment or server.
const config: ViteUserConfig = defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [paraglideVitePlugin(PARAGLIDE_OPTIONS), viteReact()],
    test: {
        environment: 'jsdom',
        include: ['src/**/*.test.{ts,tsx}'],
        setupFiles: ['./src/shared/testing/setup.ts'],
        restoreMocks: true,
    },
});

export default config;
