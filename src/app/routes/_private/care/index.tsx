import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { NoActivePets } from '@/app/layouts/no-active-pets';
import { loadForActivePets } from '@/app/loaders/load-for-active-pets';
import type { RouterAppContext } from '@/app/types/router.types';
import { AllCarePage } from '@/features/care/components/all-care-page';
import { careOverviewQuery } from '@/features/care/queries/care-overview.query';
import type { RoutineProgress } from '@/features/care/types/care-view.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/_private/care/')({
    loader: async ({
        context,
        location,
    }: {
        context: RouterAppContext;
        location: { href: string };
    }): Promise<ApiResult<PetGroup<RoutineProgress[]>[]>> =>
        await loadForActivePets(
            context.queryClient,
            context.isReload(location.href),
            careOverviewQuery,
        ),
    head: () => ({ meta: [{ title: m.care_meta_title() }] }),
    component: AllCareRoute,
});

function AllCareRoute(): ReactElement {
    return <AllCarePage groups={Route.useLoaderData()} withoutPets={<NoActivePets />} />;
}
