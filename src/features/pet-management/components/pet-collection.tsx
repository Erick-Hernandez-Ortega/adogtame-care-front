import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';

import type { PetListResult } from '../api/fetch-active-pets';
import type { PetSummary } from '../model/pet-summary';
import { NoPets } from './no-pets';
import { PetCard } from './pet-card';

interface PetCollectionProps {
    result: PetListResult;
}

/** The pets of the account, or why they cannot be shown. */
export function PetCollection({ result }: PetCollectionProps): ReactElement {
    if (!result.isSuccessful) {
        return <LoadError errorCode={result.errorCode} />;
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
