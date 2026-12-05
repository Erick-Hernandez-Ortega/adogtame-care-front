import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetSummary } from '../contracts/pet.contract';
import { AddPetLink } from './add-pet-link';
import { PetDirectory } from './pet-directory';

/** Every pet of the account, the archived ones apart. */
export function PetsPage({ pets }: { pets: ApiResult<PetSummary[]> }): ReactElement {
    if (!pets.isSuccessful) {
        return <LoadError errorCode={pets.errorCode} />;
    }

    const hasActive: boolean = pets.data.some((pet): boolean => pet.status === 'ACTIVE');

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                    <h1 className="text-[2rem] leading-tight font-bold">{m.navigation_pets()}</h1>
                    <p className="text-muted-foreground text-base">{m.pets_page_description()}</p>
                </div>
                {/* Without active pets, the empty state already offers to add one. */}
                {hasActive && <AddPetLink />}
            </div>
            <PetDirectory pets={pets.data} />
        </div>
    );
}
