import { Link } from '@tanstack/react-router';
import { Pencil } from 'lucide-react';
import type { ReactElement } from 'react';

import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetDetail } from '../contracts/pet.contract';
import { canManagePet } from '../utils/can-manage-pet';
import { PetArchiveAction } from './pet-archive-action';
import { PetProfile } from './pet-profile';

export function PetOverview({ pet }: { pet: PetDetail }): ReactElement {
    return (
        <div className="flex flex-col gap-4">
            <PetProfile pet={pet} />
            <div className="flex flex-wrap items-start justify-between gap-3">
                {canManagePet(pet) && (
                    <Link
                        to="/pets/$petId/edit"
                        params={{ petId: pet.id }}
                        className={buttonVariants()}
                    >
                        <Pencil aria-hidden="true" />
                        {m.pet_edit()}
                    </Link>
                )}
                <PetArchiveAction pet={pet} />
            </div>
        </div>
    );
}
