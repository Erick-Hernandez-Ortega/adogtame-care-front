import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import { getCareHistory } from '@/features/care/api/get-care-history';
import { CareHistoryPage } from '@/features/care/components/care-history-page';
import type { CareHistoryFilters } from '@/features/care/contracts/care-inputs.contract';
import { parseHistorySearch } from '@/features/care/mappers/parse-history-search';
import type { CareHistory } from '@/features/care/types/care-view.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

export const Route = createFileRoute('/_private/pets/$petId/care/history')({
    validateSearch: (search: Record<string, unknown>): CareHistoryFilters =>
        parseHistorySearch(search),
    loaderDeps: ({ search }: { search: CareHistoryFilters }): CareHistoryFilters => search,
    loader: async ({
        params,
        deps,
    }: {
        params: { petId: string };
        deps: CareHistoryFilters;
    }): Promise<ApiResult<CareHistory>> =>
        ensureLoaded(await getCareHistory({ data: { petId: params.petId, ...deps } })),
    component: CareHistoryRoute,
});

function CareHistoryRoute(): ReactElement {
    const history: ApiResult<CareHistory> = Route.useLoaderData();
    const filters: CareHistoryFilters = Route.useSearch();

    return <CareHistoryPage petId={useLoadedPet().id} history={history} filters={filters} />;
}
