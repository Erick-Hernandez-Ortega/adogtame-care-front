import type { ReactElement } from 'react';

import type { PetGroup } from '@/shared/api/types/pet-group.types';

import type { HealthRecord } from '../contracts/health-record.contract';
import { buildUpcomingVaccines } from '../mappers/build-upcoming-vaccines';
import type { PetVaccinations } from '../types/upcoming-vaccine.types';
import { UpcomingVaccinesSection } from './upcoming-vaccines-section';

interface AllHealthVaccinesProps {
    groups: PetGroup<HealthRecord[]>[];
    today: string;
}

/** The doses to attend, taken from the vaccinations already shown. */
export function AllHealthVaccines({ groups, today }: AllHealthVaccinesProps): ReactElement {
    const vaccinations: PetVaccinations[] = groups.map(
        ({ pet, data }: PetGroup<HealthRecord[]>): PetVaccinations => ({
            petId: pet.id,
            records: data,
        }),
    );

    return (
        <UpcomingVaccinesSection
            vaccines={{ isSuccessful: true, data: buildUpcomingVaccines(vaccinations, today) }}
            pets={groups.map(({ pet }) => pet)}
        />
    );
}
