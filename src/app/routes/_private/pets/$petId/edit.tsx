import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import { PetEditPage } from '@/features/pet-management/components/pet-edit-page';

export const Route = createFileRoute('/_private/pets/$petId/edit')({
    component: PetEditRoute,
});

function PetEditRoute(): ReactElement {
    const pet: ReturnType<typeof useLoadedPet> = useLoadedPet();

    return <PetEditPage key={pet.id} pet={pet} />;
}
