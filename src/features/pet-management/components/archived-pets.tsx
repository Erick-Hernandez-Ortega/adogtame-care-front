import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetSummary } from '../contracts/pet.contract';
import { PetGrid } from './pet-grid';

/** Archived pets, folded away until asked for. */
export function ArchivedPets({ pets }: { pets: PetSummary[] }): ReactElement {
    return (
        <details className="flex flex-col">
            <summary className="text-muted-foreground w-fit cursor-pointer rounded-lg text-sm font-medium">
                {m.pets_archived({ count: pets.length })}
            </summary>
            <div className="pt-4">
                <PetGrid pets={pets} />
            </div>
        </details>
    );
}
