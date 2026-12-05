import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { DashboardSummary } from '@/app/layouts/dashboard-summary';
import { TodayCareSection } from '@/features/care/components/today-care-section';
import type { TodayCare } from '@/features/care/types/care-view.types';
import { UpcomingVaccinesSection } from '@/features/health/components/upcoming-vaccines-section';
import type { UpcomingVaccine } from '@/features/health/types/upcoming-vaccine.types';
import { AddPetLink } from '@/features/pet-management/components/add-pet-link';
import { PetCollection } from '@/features/pet-management/components/pet-collection';
import type { PetSummary } from '@/features/pet-management/contracts/pet.contract';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface DashboardPageProps {
    pets: ApiResult<PetSummary[]>;
    /** Absent when there is no active pet to ask about. */
    care: ApiResult<TodayCare> | null;
    /** Absent when there is no active pet to ask about. */
    vaccines: ApiResult<UpcomingVaccine[]> | null;
}

export function DashboardPage({ pets, care, vaccines }: DashboardPageProps): ReactElement {
    const activePets: PetSummary[] = pets.isSuccessful
        ? pets.data.filter((pet: PetSummary): boolean => pet.status === 'ACTIVE')
        : [];

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-1">
                <h1 className="text-[2rem] leading-tight font-bold">{m.dashboard_greeting()}</h1>
                <p className="text-muted-foreground text-base">{m.dashboard_description()}</p>
            </div>
            {care !== null && vaccines !== null && (
                <DashboardSummary petCount={activePets.length} care={care} vaccines={vaccines} />
            )}
            <section aria-labelledby="pets-title" className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 id="pets-title" className="text-xl font-semibold">
                        {m.pets_title()}
                    </h2>
                    {/* Without pets, the empty state already offers to add one. */}
                    {activePets.length > 0 && (
                        <div className="flex items-center gap-4">
                            <Link to="/pets" className="text-primary text-sm font-medium">
                                {m.pets_see_all()}
                            </Link>
                            <AddPetLink />
                        </div>
                    )}
                </div>
                <PetCollection result={pets} />
            </section>
            {care !== null && <TodayCareSection care={care} pets={activePets} />}
            {vaccines !== null && (
                <UpcomingVaccinesSection vaccines={vaccines} pets={activePets} isLinkedToAll />
            )}
        </div>
    );
}
