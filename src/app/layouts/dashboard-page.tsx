import type { ReactElement } from 'react';

import { AddPetLink } from '@/features/pet-management/components/add-pet-link';
import { PetCollection } from '@/features/pet-management/components/pet-collection';
import type { PetSummary } from '@/features/pet-management/contracts/pet.contract';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface DashboardPageProps {
    pets: ApiResult<PetSummary[]>;
}

export function DashboardPage({ pets }: DashboardPageProps): ReactElement {
    // Without pets, the empty state already offers to add one.
    const hasPets: boolean =
        pets.isSuccessful && pets.data.some((pet: PetSummary): boolean => pet.status === 'ACTIVE');

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-1">
                <h1 className="text-[2rem] leading-tight font-bold">{m.dashboard_greeting()}</h1>
                <p className="text-muted-foreground text-base">{m.dashboard_description()}</p>
            </div>
            <section aria-labelledby="pets-title" className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 id="pets-title" className="text-xl font-semibold">
                        {m.pets_title()}
                    </h2>
                    {hasPets && <AddPetLink />}
                </div>
                <PetCollection result={pets} />
            </section>
        </div>
    );
}
