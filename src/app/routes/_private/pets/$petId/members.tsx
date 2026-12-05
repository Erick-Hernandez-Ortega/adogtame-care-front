import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import type { RouterAppContext } from '@/app/types/router.types';
import { PetMembersPage } from '@/features/pet-management/components/pet-members-page';
import { petMembersQuery } from '@/features/pet-management/queries/pet-members.query';
import type { PetMember } from '@/features/pet-management/types/pet-member.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { loadQuery } from '@/shared/query/load-query';

export const Route = createFileRoute('/_private/pets/$petId/members')({
    loader: async ({
        context,
        params,
        location,
    }: {
        context: RouterAppContext;
        params: { petId: string };
        location: { href: string };
    }): Promise<ApiResult<PetMember[]>> =>
        ensureLoaded(
            await loadQuery(
                context.queryClient,
                petMembersQuery(params.petId),
                context.isReload(location.href),
            ),
        ),
    component: PetMembersRoute,
});

function PetMembersRoute(): ReactElement {
    const members: ApiResult<PetMember[]> = Route.useLoaderData();

    return <PetMembersPage pet={useLoadedPet()} members={members} />;
}
