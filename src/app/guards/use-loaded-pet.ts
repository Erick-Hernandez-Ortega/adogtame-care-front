import { getRouteApi } from '@tanstack/react-router';

import type { PetDetail } from '@/features/pet-management/model/pet-detail';
import type { ApiResult } from '@/shared/api/api-result';

const petRoute = getRouteApi('/_private/pets/$petId');

/** The pet of the surrounding route, which renders its children only once loaded. */
export function useLoadedPet(): PetDetail {
    const pet: ApiResult<PetDetail> = petRoute.useLoaderData();

    if (!pet.isSuccessful) {
        throw new Error('Pet pages require a loaded pet');
    }

    return pet.data;
}
