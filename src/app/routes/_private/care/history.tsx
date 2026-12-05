import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { NoActivePets } from '@/app/layouts/no-active-pets';
import { loadForActivePets } from '@/app/loaders/load-for-active-pets';
import type { RouterAppContext } from '@/app/types/router.types';
import { AllCareHistoryPage } from '@/features/care/components/all-care-history-page';
import { careHistoryQuery } from '@/features/care/queries/care-history.query';
import type { CareHistory } from '@/features/care/types/care-view.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { m } from '@/shared/i18n/paraglide/messages.js';
import type { ApiQuery } from '@/shared/query/types/query.types';

export const Route = createFileRoute('/_private/care/history')({
    loader: async ({
        context,
        location,
    }: {
        context: RouterAppContext;
        location: { href: string };
    }): Promise<ApiResult<PetGroup<CareHistory>[]>> =>
        await loadForActivePets(
            context.queryClient,
            context.isReload(location.href),
            (petId: string): ApiQuery<CareHistory> => careHistoryQuery({ petId }),
        ),
    head: () => ({ meta: [{ title: m.care_meta_title() }] }),
    component: AllCareHistoryRoute,
});

function AllCareHistoryRoute(): ReactElement {
    return <AllCareHistoryPage groups={Route.useLoaderData()} withoutPets={<NoActivePets />} />;
}
