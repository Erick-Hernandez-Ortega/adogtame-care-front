import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import type { ReactElement } from 'react';

import { AppHeader } from '@/app/layouts/app-header';
import { Toaster } from '@/shared/adogtame-care-ui/toaster/toaster';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import appStylesUrl from '@/shared/styles/globals.css?url';

export type RouterAppContext = Record<string, never>;

export const Route = createRootRouteWithContext<RouterAppContext>()({
    head: () => ({
        meta: [
            { charSet: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { title: m.app_name() },
        ],
        links: [{ rel: 'stylesheet', href: appStylesUrl }],
    }),
    component: RootDocument,
});

function RootDocument(): ReactElement {
    return (
        <html lang={getLocale()} className="dark">
            <head>
                <HeadContent />
            </head>
            <body>
                <div className="grid h-svh grid-rows-[auto_1fr]">
                    <AppHeader />
                    <Outlet />
                </div>
                <Toaster />
                <TanStackRouterDevtools position="bottom-left" />
                <Scripts />
            </body>
        </html>
    );
}
