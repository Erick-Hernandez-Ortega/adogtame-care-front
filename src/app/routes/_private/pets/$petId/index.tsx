import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import { PetOverview } from '@/features/pet-management/components/pet-overview';

export const Route = createFileRoute('/_private/pets/$petId/')({
    component: PetProfileRoute,
});

function PetProfileRoute(): ReactElement {
    return <PetOverview pet={useLoadedPet()} />;
}
