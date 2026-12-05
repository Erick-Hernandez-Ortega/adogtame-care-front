import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import type { ReactElement } from 'react';

import { AppHeader } from '@/app/layouts/app-header';
import appStylesUrl from '@/shared/styles/globals.css?url';
import { Toaster } from '@/shared/ui/sonner';

export type RouterAppContext = Record<string, never>;

export const Route = createRootRouteWithContext<RouterAppContext>()({
    head: () => ({
        meta: [
            { charSet: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { title: 'Adogtame Care' },
        ],
        links: [{ rel: 'stylesheet', href: appStylesUrl }],
    }),
    component: RootDocument,
});

function RootDocument(): ReactElement {
    return (
        <html lang="en" className="dark">
            <head>
                <HeadContent />
            </head>
            <body>
                <div className="grid h-svh grid-rows-[auto_1fr]">
                    <AppHeader />
                    <Outlet />
                </div>
                <Toaster richColors />
                <TanStackRouterDevtools position="bottom-left" />
                <Scripts />
            </body>
        </html>
    );
}
