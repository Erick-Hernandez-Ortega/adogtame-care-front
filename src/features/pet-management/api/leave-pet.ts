import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { petTargetSchema } from '../schemas/pet-input.schema';
import { changePet } from './change-pet';

export const leavePet = createServerFn({ method: 'POST' })
    .validator(petTargetSchema)
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await changePet(createServerApiClient(), {
                path: `/pets/${encodeURIComponent(data.petId)}/leave`,
                method: 'POST',
            }),
    );
