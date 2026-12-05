import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { varlockVitePlugin } from '@varlock/vite-integration';
import viteReact from '@vitejs/plugin-react';
import { defineConfig, type UserConfig } from 'vite';

import { PARAGLIDE_OPTIONS } from './paraglide.config.ts';

const config: UserConfig = defineConfig({
    server: {
        port: 3001,
    },
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [
        varlockVitePlugin({ ssrInjectMode: 'auto-load' }),
        paraglideVitePlugin(PARAGLIDE_OPTIONS),
        tailwindcss(),
        tanstackStart({
            start: {
                entry: 'app/start',
            },
            server: {
                entry: 'app/server',
            },
            router: {
                entry: 'app/router',
                routesDirectory: 'app/routes',
                generatedRouteTree: 'app/route-tree.gen.ts',
                quoteStyle: 'single',
            },
        }),
        viteReact(),
    ],
});

export default config;
