import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import type { RouterAppContext } from '@/app/types/router.types';
import { CarePage } from '@/features/care/components/care-page';
import { careOverviewQuery } from '@/features/care/queries/care-overview.query';
import type { RoutineProgress } from '@/features/care/types/care-view.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { loadQuery } from '@/shared/query/load-query';
import type { LoaderCause } from '@/shared/query/types/query.types';

export const Route = createFileRoute('/_private/pets/$petId/care/')({
    loader: async ({
        context,
        params,
        cause,
    }: {
        context: RouterAppContext;
        params: { petId: string };
        cause: LoaderCause;
    }): Promise<ApiResult<RoutineProgress[]>> =>
        ensureLoaded(await loadQuery(context.queryClient, careOverviewQuery(params.petId), cause)),
    component: CareRoute,
});

function CareRoute(): ReactElement {
    const routines: ApiResult<RoutineProgress[]> = Route.useLoaderData();
    const pet: ReturnType<typeof useLoadedPet> = useLoadedPet();

    return <CarePage petId={pet.id} routines={routines} isReadOnly={pet.status !== 'ACTIVE'} />;
}
