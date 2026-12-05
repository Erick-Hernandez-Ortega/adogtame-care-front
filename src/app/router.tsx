import { createRouter as createTanStackRouter } from '@tanstack/react-router';

import { NotFound } from '@/app/layouts/not-found';
import { Loader } from '@/shared/adogtame-care-ui/loader/loader';

import { routeTree } from './route-tree.gen';

// biome-ignore lint/nursery/useExplicitType: the inferred router type is too complex to spell out.
export const getRouter = () => {
    const router = createTanStackRouter({
        routeTree,
        scrollRestoration: true,
        defaultPreloadStaleTime: 0,
        context: {},
        defaultPendingComponent: Loader,
        defaultNotFoundComponent: NotFound,
    });

    return router;
};

declare module '@tanstack/react-router' {
    interface Register {
        router: ReturnType<typeof getRouter>;
    }
}
