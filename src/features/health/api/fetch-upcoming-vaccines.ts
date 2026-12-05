import { fetchForEachPet } from '@/shared/api/fetch-for-each-pet';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetResult } from '@/shared/api/types/pet-result.types';

import type { HealthRecord } from '../contracts/health-record.contract';
import { buildUpcomingVaccines } from '../mappers/build-upcoming-vaccines';
import type { PetVaccinations, UpcomingVaccine } from '../types/upcoming-vaccine.types';
import { fetchHealthRecords } from './fetch-health-records';

/** The backend has no view across pets, so each one is asked for its vaccinations. */
export async function fetchUpcomingVaccines(
    client: ApiClient,
    petIds: string[],
    today: string,
): Promise<ApiResult<UpcomingVaccine[]>> {
    const vaccinations: ApiResult<PetResult<HealthRecord[]>[]> = await fetchForEachPet(
        petIds,
        (petId: string): Promise<ApiResult<HealthRecord[]>> =>
            fetchHealthRecords(client, { petId, kind: 'vaccinations' }),
    );

    if (!vaccinations.isSuccessful) {
        return vaccinations;
    }

    return {
        isSuccessful: true,
        data: buildUpcomingVaccines(
            vaccinations.data.map(
                ({ petId, data }: PetResult<HealthRecord[]>): PetVaccinations => ({
                    petId,
                    records: data,
                }),
            ),
            today,
        ),
    };
}
