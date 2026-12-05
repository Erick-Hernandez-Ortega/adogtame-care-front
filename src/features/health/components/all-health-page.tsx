import type { ReactElement, ReactNode } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import type { HealthOverview } from '../types/health-overview.types';
import { AllHealthNav } from './all-health-nav';
import { AllHealthVaccines } from './all-health-vaccines';
import { PetRecordsSection } from './pet-records-section';

interface AllHealthPageProps {
    overview: HealthOverview;
    /** Shown when there is no active pet. */
    withoutPets: ReactNode;
}

export function AllHealthPage({ overview, withoutPets }: AllHealthPageProps): ReactElement {
    const { kind, groups, today }: HealthOverview = overview;
    const hasPets: boolean = groups.isSuccessful && groups.data.length > 0;

    return (
        <div className="flex max-w-2xl flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-[2rem] leading-tight font-bold">{m.navigation_health()}</h1>
                <p className="text-muted-foreground text-base">{m.health_all_description()}</p>
            </div>
            <AllHealthNav />
            {!groups.isSuccessful && <LoadError errorCode={groups.errorCode} />}
            {groups.isSuccessful && !hasPets && withoutPets}
            {groups.isSuccessful && hasPets && kind === 'vaccinations' && (
                <AllHealthVaccines groups={groups.data} today={today} />
            )}
            {groups.isSuccessful &&
                groups.data.map(
                    (group: PetGroup<HealthRecord[]>): ReactElement => (
                        <PetRecordsSection key={group.pet.id} kind={kind} group={group} />
                    ),
                )}
        </div>
    );
}
