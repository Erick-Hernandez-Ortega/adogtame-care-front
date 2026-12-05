import { toApiResult } from '@/shared/api/api-result';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { SavedPet } from '../contracts/pet.contract';
import type { PetRegistration } from '../contracts/pet-requests.contract';
import { savedPetSchema } from '../schemas/saved-pet.schema';

/** Registers a pet owned by the current account. */
export function createPet(
    client: ApiClient,
    registration: PetRegistration,
): Promise<ApiResult<SavedPet>> {
    return toApiResult(
        (): Promise<SavedPet> =>
            client.request({
                path: '/pets',
                method: 'POST',
                body: registration,
                schema: savedPetSchema,
            }),
    );
}
