import { createServerFn } from '@tanstack/react-start';

import { toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetDetail } from '../contracts/pet.contract';
import { petDetailSchema } from '../schemas/pet-detail.schema';
import { petUpdateRequestSchema } from '../schemas/pet-update.schema';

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
