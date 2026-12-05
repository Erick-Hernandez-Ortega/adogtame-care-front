import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import type { ReactElement } from 'react';

import type { RouterAppContext } from '@/app/types/router.types';
import { Toaster } from '@/shared/adogtame-care-ui/toaster/toaster';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import appStylesUrl from '@/shared/styles/globals.css?url';

export const Route = createRootRouteWithContext<RouterAppContext>()({
    head: () => ({
        meta: [
            { charSet: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { title: m.app_name() },
            { name: 'description', content: m.app_tagline() },
            { name: 'theme-color', content: '#7c3aed' },
        ],
        links: [
            { rel: 'stylesheet', href: appStylesUrl },
            { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
            { rel: 'apple-touch-icon', href: '/images/apple-touch-icon.png' },
            { rel: 'manifest', href: '/site.webmanifest' },
        ],
    }),
    component: RootDocument,
});

function RootDocument(): ReactElement {
    return (
        <html lang={getLocale()}>
            <head>
                <HeadContent />
            </head>
            <body>
                <Outlet />
                <Toaster />
                <TanStackRouterDevtools position="bottom-left" />
                <Scripts />
            </body>
        </html>
    );
}
