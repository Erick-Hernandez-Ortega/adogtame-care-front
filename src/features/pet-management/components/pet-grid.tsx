import type { ReactElement } from 'react';

import type { PetSummary } from '../model/pet-summary';
import { PetCard } from './pet-card';

export function PetGrid({ pets }: { pets: PetSummary[] }): ReactElement {
    return (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pets.map(
                (pet: PetSummary): ReactElement => (
                    <li key={pet.id}>
                        <PetCard pet={pet} />
                    </li>
                ),
            )}
        </ul>
    );
}
