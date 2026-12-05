import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import { getCareHistory } from '@/features/care/api/get-care-history';
import { CareHistoryPage } from '@/features/care/components/care-history-page';
import type { CareHistoryEntry } from '@/features/care/model/care-activity';
import type { ApiResult } from '@/shared/api/api-result';

export const Route = createFileRoute('/_private/pets/$petId/care/history')({
    loader: async ({
        params,
    }: {
        params: { petId: string };
    }): Promise<ApiResult<CareHistoryEntry[]>> =>
        ensureLoaded(await getCareHistory({ data: { petId: params.petId } })),
    component: CareHistoryRoute,
});

function CareHistoryRoute(): ReactElement {
    const history: ApiResult<CareHistoryEntry[]> = Route.useLoaderData();

    return <CareHistoryPage petId={useLoadedPet().id} history={history} />;
}
