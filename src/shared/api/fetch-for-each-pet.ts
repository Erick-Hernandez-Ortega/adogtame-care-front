import type { ApiResult } from './types/api-result.types';
import type { PetResult } from './types/pet-result.types';

interface Outcome<Data> {
    petId: string;
    result: ApiResult<Data>;
}

/**
 * Asks about several pets at once, for backend data that only exists per pet. A pet
 * that is no longer accessible is left out; any other failure fails the whole
 * request, because a partial list would look complete.
 */
export async function fetchForEachPet<Data>(
    petIds: string[],
    load: (petId: string) => Promise<ApiResult<Data>>,
): Promise<ApiResult<PetResult<Data>[]>> {
    const outcomes: Outcome<Data>[] = await Promise.all(
        petIds.map(
            async (petId: string): Promise<Outcome<Data>> => ({
                petId,
                result: await load(petId),
            }),
        ),
    );
    const loaded: PetResult<Data>[] = [];

    for (const { petId, result } of outcomes) {
        if (result.isSuccessful) {
            loaded.push({ petId, data: result.data });
        } else if (result.errorCode !== 'PET_NOT_FOUND') {
            return result;
        }
    }

    return { isSuccessful: true, data: loaded };
}
