import { fetchForEachPet } from '@/shared/api/fetch-for-each-pet';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetResult } from '@/shared/api/types/pet-result.types';

import { buildTodayCare } from '../mappers/build-today-care';
import type { PetRoutines, RoutineProgress, TodayCare } from '../types/care-view.types';

/** The backend has no view across pets, so each one is asked for its routines. */
export async function fetchTodayCare(
    petIds: string[],
    loadOverview: (petId: string) => Promise<ApiResult<RoutineProgress[]>>,
): Promise<ApiResult<TodayCare>> {
    const overviews: ApiResult<PetResult<RoutineProgress[]>[]> = await fetchForEachPet(
        petIds,
        loadOverview,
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
