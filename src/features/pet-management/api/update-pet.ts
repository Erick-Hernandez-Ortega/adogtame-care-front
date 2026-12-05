import { createServerFn } from '@tanstack/react-start';

import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { type PetDetail, petDetailSchema } from '../model/pet-detail';
import { petUpdateRequestSchema } from '../model/pet-update';

export const updatePet = createServerFn({ method: 'POST' })
    .validator(petUpdateRequestSchema)
    .handler(
        async ({ data }): Promise<ApiResult<PetDetail>> =>
            await toApiResult(
                (): Promise<PetDetail> =>
                    createServerApiClient().request({
                        path: `/pets/${encodeURIComponent(data.petId)}`,
                        method: 'PATCH',
                        body: data.profile,
                        schema: petDetailSchema,
                    }),
            ),
    );
