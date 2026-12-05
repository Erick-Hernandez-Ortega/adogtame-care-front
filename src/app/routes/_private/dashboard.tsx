import { createFileRoute, redirect } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { DashboardPage } from '@/app/layouts/dashboard-page';
import type { PetListResult } from '@/features/pet-management/api/fetch-active-pets';
import { listPets } from '@/features/pet-management/api/list-pets';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/_private/dashboard')({
    loader: async (): Promise<PetListResult> => {
        const result: PetListResult = await listPets();

        // The token expired or was rejected: the server already dropped the cookie.
        if (!result.isSuccessful && result.errorCode === 'UNAUTHENTICATED') {
            throw redirect({ to: '/login' });
        }

        return result;
    },
    head: () => ({ meta: [{ title: m.dashboard_meta_title() }] }),
    component: DashboardRoute,
});

function DashboardRoute(): ReactElement {
    const pets: PetListResult = Route.useLoaderData();

    return <DashboardPage pets={pets} />;
}
