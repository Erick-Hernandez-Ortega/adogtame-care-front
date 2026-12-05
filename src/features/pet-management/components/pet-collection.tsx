import type { ReactElement } from 'react';

import type { PetListResult } from '../api/fetch-active-pets';
import type { PetSummary } from '../model/pet-summary';
import { NoPets } from './no-pets';
import { PetCard } from './pet-card';
import { PetListError } from './pet-list-error';

interface PetCollectionProps {
    result: PetListResult;
}

/** The pets of the account, or why they cannot be shown. */
export function PetCollection({ result }: PetCollectionProps): ReactElement {
    if (!result.isSuccessful) {
        return <PetListError errorCode={result.errorCode} />;
    }

    if (result.pets.length === 0) {
        return <NoPets />;
    }

    return (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {result.pets.map(
                (pet: PetSummary): ReactElement => (
                    <li key={pet.id}>
                        <PetCard pet={pet} />
                    </li>
                ),
            )}
        </ul>
    );
}
