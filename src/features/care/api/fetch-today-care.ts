import { fetchForEachPet } from '@/shared/api/fetch-for-each-pet';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetResult } from '@/shared/api/types/pet-result.types';

import { buildTodayCare } from '../mappers/build-today-care';
import type { PetRoutines, RoutineProgress, TodayCare } from '../types/care-view.types';
import { fetchCareOverview } from './fetch-care-overview';

/** The backend has no view across pets, so each one is asked for its routines. */
export async function fetchTodayCare(
    client: ApiClient,
    petIds: string[],
    now: Date,
): Promise<ApiResult<TodayCare>> {
    const overviews: ApiResult<PetResult<RoutineProgress[]>[]> = await fetchForEachPet(
        petIds,
        (petId: string): Promise<ApiResult<RoutineProgress[]>> =>
            fetchCareOverview(client, petId, now),
    );

    if (!overviews.isSuccessful) {
        return overviews;
    }

    return {
        isSuccessful: true,
        data: buildTodayCare(
            overviews.data.map(
                ({ petId, data }: PetResult<RoutineProgress[]>): PetRoutines => ({
                    petId,
                    routines: data,
                }),
            ),
        ),
    };
}
