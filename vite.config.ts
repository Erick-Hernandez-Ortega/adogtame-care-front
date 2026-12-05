import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { varlockVitePlugin } from '@varlock/vite-integration';
import viteReact from '@vitejs/plugin-react';
import { defineConfig, type UserConfig } from 'vite';

const config: UserConfig = defineConfig({
    server: {
        port: 3001,
    },
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [
        varlockVitePlugin({ ssrInjectMode: 'auto-load' }),
        paraglideVitePlugin({
            project: './project.inlang',
            outdir: './src/shared/i18n/paraglide',
            outputStructure: 'message-modules',
            strategy: ['cookie', 'preferredLanguage', 'baseLocale'],
            cookieSameSite: 'lax',
            cookieSecure: 'auto',
        }),
        tailwindcss(),
        tanstackStart({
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
