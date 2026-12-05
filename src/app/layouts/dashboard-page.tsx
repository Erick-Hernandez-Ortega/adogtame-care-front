import type { ReactElement } from 'react';

import type { PetListResult } from '@/features/pet-management/api/fetch-active-pets';
import { PetCollection } from '@/features/pet-management/components/pet-collection';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface DashboardPageProps {
    pets: PetListResult;
}

export function DashboardPage({ pets }: DashboardPageProps): ReactElement {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-1">
                <h1 className="text-[2rem] leading-tight font-bold">{m.dashboard_greeting()}</h1>
                <p className="text-muted-foreground text-base">{m.dashboard_description()}</p>
            </div>
            <section aria-labelledby="pets-title" className="flex flex-col gap-4">
                <h2 id="pets-title" className="text-xl font-semibold">
                    {m.pets_title()}
                </h2>
                <PetCollection result={pets} />
            </section>
        </div>
    );
}
