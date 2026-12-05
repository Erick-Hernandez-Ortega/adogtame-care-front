import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { DashboardPage } from '@/app/layouts/dashboard-page';
import { getTodayCare } from '@/features/care/api/get-today-care';
import type { TodayCare } from '@/features/care/types/care-view.types';
import { listPets } from '@/features/pet-management/api/list-pets';
import type { PetSummary } from '@/features/pet-management/contracts/pet.contract';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface DashboardData {
    pets: ApiResult<PetSummary[]>;
    care: ApiResult<TodayCare> | null;
}

export const Route = createFileRoute('/_private/dashboard')({
    loader: async (): Promise<DashboardData> => {
        const pets: ApiResult<PetSummary[]> = ensureLoaded(await listPets());
        const petIds: string[] = pets.isSuccessful
            ? pets.data.filter((pet): boolean => pet.status === 'ACTIVE').map((pet) => pet.id)
            : [];

        if (petIds.length === 0) {
            return { pets, care: null };
        }

        return { pets, care: ensureLoaded(await getTodayCare({ data: { petIds } })) };
    },
    head: () => ({ meta: [{ title: m.dashboard_meta_title() }] }),
    component: DashboardRoute,
});

function DashboardRoute(): ReactElement {
    const { pets, care }: DashboardData = Route.useLoaderData();

    return <DashboardPage pets={pets} care={care} />;
}
