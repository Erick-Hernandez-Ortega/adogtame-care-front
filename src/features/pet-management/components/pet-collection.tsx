import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetSummary } from '../contracts/pet.contract';
import { ArchivedPets } from './archived-pets';
import { NoPets } from './no-pets';
import { PetGrid } from './pet-grid';

/** The pets of the account, or why they cannot be shown. */
export function PetCollection({ result }: { result: ApiResult<PetSummary[]> }): ReactElement {
    if (!result.isSuccessful) {
        return <LoadError errorCode={result.errorCode} />;
    }

    const active: PetSummary[] = result.data.filter((pet): boolean => pet.status === 'ACTIVE');
    const archived: PetSummary[] = result.data.filter((pet): boolean => pet.status === 'ARCHIVED');

    return (
        <div className="flex flex-col gap-6">
            {active.length === 0 ? <NoPets /> : <PetGrid pets={active} />}
            {archived.length > 0 && <ArchivedPets pets={archived} />}
        </div>
    );
}
