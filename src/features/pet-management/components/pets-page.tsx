import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetSummary } from '../contracts/pet.contract';
import { AddPetLink } from './add-pet-link';
import { NoPets } from './no-pets';
import { PetGrid } from './pet-grid';

/** Every pet of the account, the archived ones apart. */
export function PetsPage({ pets }: { pets: ApiResult<PetSummary[]> }): ReactElement {
    if (!pets.isSuccessful) {
        return <LoadError errorCode={pets.errorCode} />;
    }

    const active: PetSummary[] = pets.data.filter((pet): boolean => pet.status === 'ACTIVE');
    const archived: PetSummary[] = pets.data.filter((pet): boolean => pet.status === 'ARCHIVED');

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                    <h1 className="text-[2rem] leading-tight font-bold">{m.navigation_pets()}</h1>
                    <p className="text-muted-foreground text-base">{m.pets_page_description()}</p>
                </div>
                {active.length > 0 && <AddPetLink />}
            </div>
            <section aria-labelledby="active-pets-title" className="flex flex-col gap-4">
                <h2 id="active-pets-title" className="text-xl font-semibold">
                    {m.pets_active_title()}
                </h2>
                {active.length === 0 ? <NoPets /> : <PetGrid pets={active} />}
            </section>
            {archived.length > 0 && (
                <section aria-labelledby="archived-pets-title" className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <h2 id="archived-pets-title" className="text-xl font-semibold">
                            {m.pets_archived_title()}
                        </h2>
                        <p className="text-muted-foreground text-sm">
                            {m.pets_archived_description()}
                        </p>
                    </div>
                    <PetGrid pets={archived} />
                </section>
            )}
        </div>
    );
}
