import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetDetail } from '../contracts/pet.contract';
import { canManagePet } from '../utils/can-manage-pet';
import { PetEditForm } from './pet-edit-form';

export function PetEditPage({ pet }: { pet: PetDetail }): ReactElement {
    return (
        <section aria-labelledby="edit-title" className="flex max-w-2xl flex-col gap-4">
            <h2 id="edit-title" className="text-xl font-semibold">
                {m.pet_edit()}
            </h2>
            {canManagePet(pet) ? (
                <PetEditForm pet={pet} />
            ) : (
                <p className="text-muted-foreground text-sm">{m.pet_edit_forbidden()}</p>
            )}
        </section>
    );
}
