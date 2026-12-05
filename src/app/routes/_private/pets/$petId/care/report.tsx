import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import type { RouterAppContext } from '@/app/types/router.types';
import { CareReportPage } from '@/features/care/components/care-report-page';
import type {
    CareReportPeriod,
    CareReportSearch,
} from '@/features/care/contracts/care-inputs.contract';
import { parseReportSearch } from '@/features/care/mappers/parse-report-search';
import { resolveReportPeriod } from '@/features/care/mappers/resolve-report-period';
import { careReportQuery } from '@/features/care/queries/care-report.query';
import type { CareReportData, RoutineReport } from '@/features/care/types/care-report.types';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { loadQuery } from '@/shared/query/load-query';
import type { ApiQuery } from '@/shared/query/types/query.types';

export const Route = createFileRoute('/_private/pets/$petId/care/report')({
    validateSearch: (search: Record<string, unknown>): CareReportSearch =>
        parseReportSearch(search),
    loaderDeps: ({ search }: { search: CareReportSearch }): CareReportSearch => search,
    loader: async ({
        context,
        params,
        deps,
        location,
    }: {
        context: RouterAppContext;
        params: { petId: string };
        deps: CareReportSearch;
        location: { href: string };
    }): Promise<CareReportData> => {
        const today: string = getCurrentUtcDate();
        const period: CareReportPeriod = resolveReportPeriod(deps, today);
        const query: ApiQuery<RoutineReport[]> = careReportQuery({
            petId: params.petId,
            ...period,
        });

        return {
            period,
            today,
            routines: ensureLoaded(
                await loadQuery(context.queryClient, query, context.isReload(location.href)),
            ),
        };
    },
    component: CareReportRoute,
});

function CareReportRoute(): ReactElement {
    return <CareReportPage petId={useLoadedPet().id} data={Route.useLoaderData()} />;
}
