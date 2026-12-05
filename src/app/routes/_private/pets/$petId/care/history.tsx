import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import type { RouterAppContext } from '@/app/types/router.types';
import { CareHistoryPage } from '@/features/care/components/care-history-page';
import type { CareHistoryFilters } from '@/features/care/contracts/care-inputs.contract';
import { parseHistorySearch } from '@/features/care/mappers/parse-history-search';
import { careHistoryQuery } from '@/features/care/queries/care-history.query';
import type { CareHistory } from '@/features/care/types/care-view.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { loadQuery } from '@/shared/query/load-query';
import type { ApiQuery } from '@/shared/query/types/query.types';

export const Route = createFileRoute('/_private/pets/$petId/care/history')({
    validateSearch: (search: Record<string, unknown>): CareHistoryFilters =>
        parseHistorySearch(search),
    loaderDeps: ({ search }: { search: CareHistoryFilters }): CareHistoryFilters => search,
    loader: async ({
        context,
        params,
        deps,
        location,
    }: {
        context: RouterAppContext;
        params: { petId: string };
        deps: CareHistoryFilters;
        location: { href: string };
    }): Promise<ApiResult<CareHistory>> => {
        const query: ApiQuery<CareHistory> = careHistoryQuery({ petId: params.petId, ...deps });

        return ensureLoaded(
            await loadQuery(context.queryClient, query, context.isReload(location.href)),
        );
    },
    component: CareHistoryRoute,
});

function CareHistoryRoute(): ReactElement {
    const history: ApiResult<CareHistory> = Route.useLoaderData();
    const filters: CareHistoryFilters = Route.useSearch();

    return <CareHistoryPage petId={useLoadedPet().id} history={history} filters={filters} />;
}
