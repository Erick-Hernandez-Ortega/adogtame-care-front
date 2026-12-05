import { createFileRoute, Outlet } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { requireSession } from '@/app/guards/require-session';
import { PrivateLayout } from '@/app/layouts/private-layout';

export const Route = createFileRoute('/_private')({
    beforeLoad: requireSession,
    head: () => ({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] }),
    component: PrivateRoute,
});

function PrivateRoute(): ReactElement {
    return (
        <PrivateLayout>
            <Outlet />
        </PrivateLayout>
    );
}
