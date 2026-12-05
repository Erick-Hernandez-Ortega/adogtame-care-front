import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { buildTodayCare } from '../mappers/build-today-care';
import type { PetRoutines, RoutineProgress, TodayCare } from '../types/care-view.types';
import { fetchCareOverview } from './fetch-care-overview';

interface PetOverview {
    petId: string;
    overview: ApiResult<RoutineProgress[]>;
}

/** The backend has no view across pets, so each one is asked for its routines. */
export async function fetchTodayCare(
    client: ApiClient,
    petIds: string[],
    now: Date,
): Promise<ApiResult<TodayCare>> {
    const overviews: PetOverview[] = await Promise.all(
        petIds.map(
            async (petId: string): Promise<PetOverview> => ({
                petId,
                overview: await fetchCareOverview(client, petId, now),
            }),
        ),
    );
    const pets: PetRoutines[] = [];

    for (const { petId, overview } of overviews) {
        if (overview.isSuccessful) {
            pets.push({ petId, routines: overview.data });
        } else if (overview.errorCode !== 'PET_NOT_FOUND') {
            // A partial list would look complete. A pet no longer accessible is just left out.
            return overview;
        }
    }

    return { isSuccessful: true, data: buildTodayCare(pets) };
}
