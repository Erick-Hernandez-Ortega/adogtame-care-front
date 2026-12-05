import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import { getCareOverview } from '@/features/care/api/get-care-overview';
import { CarePage } from '@/features/care/components/care-page';
import type { RoutineProgress } from '@/features/care/model/routine-progress';
import type { ApiResult } from '@/shared/api/api-result';

export const Route = createFileRoute('/_private/pets/$petId/care/')({
    loader: async ({
        params,
    }: {
        params: { petId: string };
    }): Promise<ApiResult<RoutineProgress[]>> =>
        ensureLoaded(await getCareOverview({ data: { petId: params.petId } })),
    component: CareRoute,
});

function CareRoute(): ReactElement {
    const routines: ApiResult<RoutineProgress[]> = Route.useLoaderData();
    const pet: ReturnType<typeof useLoadedPet> = useLoadedPet();

    return <CarePage petId={pet.id} routines={routines} isReadOnly={pet.status !== 'ACTIVE'} />;
}
