import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { DashboardPage } from '@/app/layouts/dashboard-page';
import { listPets } from '@/features/pet-management/api/list-pets';
import type { PetSummary } from '@/features/pet-management/contracts/pet.contract';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/_private/dashboard')({
    loader: async (): Promise<ApiResult<PetSummary[]>> => ensureLoaded(await listPets()),
    head: () => ({ meta: [{ title: m.dashboard_meta_title() }] }),
    component: DashboardRoute,
});

function DashboardRoute(): ReactElement {
    const pets: ApiResult<PetSummary[]> = Route.useLoaderData();

    return <DashboardPage pets={pets} />;
}
