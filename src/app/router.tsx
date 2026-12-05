import type { QueryClient } from '@tanstack/react-query';
import { createRouter as createTanStackRouter } from '@tanstack/react-router';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';

import { NotFound } from '@/app/layouts/not-found';
import { createQueryClient } from '@/app/query/create-query-client';
import { Loader } from '@/shared/adogtame-care-ui/loader/loader';

import { routeTree } from './route-tree.gen';

// biome-ignore lint/nursery/useExplicitType: the inferred router type is too complex to spell out.
export const getRouter = () => {
    // A new cache for every request on the server, so accounts never share one.
    const queryClient: QueryClient = createQueryClient();
    // Known once the router exists.
    let readShownHref: () => string | undefined = (): undefined => undefined;
    const router = createTanStackRouter({
        routeTree,
        scrollRestoration: true,
        defaultPreloadStaleTime: 0,
        context: {
            queryClient,
            isReload: (href: string): boolean => href === readShownHref(),
        },
        defaultPendingComponent: Loader,
        defaultNotFoundComponent: NotFound,
    });

    readShownHref = (): string | undefined => router.state.resolvedLocation?.href;

    // Sends what the server loaded to the cache of the browser, and provides it.
    setupRouterSsrQueryIntegration({ router, queryClient });

    return router;
};

declare module '@tanstack/react-router' {
    interface Register {
        router: ReturnType<typeof getRouter>;
    }
}
