import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import { listPetMembers } from '@/features/pet-management/api/list-pet-members';
import { PetMembersPage } from '@/features/pet-management/components/pet-members-page';
import type { PetMember } from '@/features/pet-management/types/pet-member.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

export const Route = createFileRoute('/_private/pets/$petId/members')({
    loader: async ({ params }: { params: { petId: string } }): Promise<ApiResult<PetMember[]>> =>
        ensureLoaded(await listPetMembers({ data: { petId: params.petId } })),
    component: PetMembersRoute,
});

function PetMembersRoute(): ReactElement {
    const members: ApiResult<PetMember[]> = Route.useLoaderData();

    return <PetMembersPage pet={useLoadedPet()} members={members} />;
}
