import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import type { RouterAppContext } from '@/app/types/router.types';
import { PetsPage } from '@/features/pet-management/components/pets-page';
import type { PetSummary } from '@/features/pet-management/contracts/pet.contract';
import { petsQuery } from '@/features/pet-management/queries/pets.query';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { loadQuery } from '@/shared/query/load-query';

export const Route = createFileRoute('/_private/pets/')({
    loader: async ({
        context,
        location,
    }: {
        context: RouterAppContext;
        location: { href: string };
    }): Promise<ApiResult<PetSummary[]>> =>
        ensureLoaded(
            await loadQuery(context.queryClient, petsQuery(), context.isReload(location.href)),
        ),
    head: () => ({ meta: [{ title: m.pets_meta_title() }] }),
    component: PetsRoute,
});

function PetsRoute(): ReactElement {
    return <PetsPage pets={Route.useLoaderData()} />;
}
