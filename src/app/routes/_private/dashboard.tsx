import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { DashboardPage } from '@/app/layouts/dashboard-page';
import { loadDashboard } from '@/app/loaders/load-dashboard';
import type { DashboardData } from '@/app/types/dashboard.types';
import type { RouterAppContext } from '@/app/types/router.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/_private/dashboard')({
    loader: async ({
        context,
        location,
    }: {
        context: RouterAppContext;
        location: { href: string };
    }): Promise<DashboardData> =>
        await loadDashboard(context.queryClient, context.isReload(location.href)),
    head: () => ({ meta: [{ title: m.dashboard_meta_title() }] }),
    component: DashboardRoute,
});

function DashboardRoute(): ReactElement {
    const { pets, care, vaccines }: DashboardData = Route.useLoaderData();

    return <DashboardPage pets={pets} care={care} vaccines={vaccines} />;
}
