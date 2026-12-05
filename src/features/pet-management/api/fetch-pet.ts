import { toApiResult } from '@/shared/api/api-result';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetDetail } from '../contracts/pet.contract';
import { petDetailSchema } from '../schemas/pet-detail.schema';

export function fetchPet(client: ApiClient, petId: string): Promise<ApiResult<PetDetail>> {
    return toApiResult(
        (): Promise<PetDetail> =>
            client.request({
                path: `/pets/${encodeURIComponent(petId)}`,
                schema: petDetailSchema,
            }),
    );
}
