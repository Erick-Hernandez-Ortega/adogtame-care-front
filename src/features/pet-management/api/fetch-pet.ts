import type { ApiClient } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';

import { type PetDetail, petDetailSchema } from '../model/pet-detail';

export function fetchPet(client: ApiClient, petId: string): Promise<ApiResult<PetDetail>> {
    return toApiResult(
        (): Promise<PetDetail> =>
            client.request({
                path: `/pets/${encodeURIComponent(petId)}`,
                schema: petDetailSchema,
            }),
    );
}
