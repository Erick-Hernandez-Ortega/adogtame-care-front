import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { petStatusChangeSchema } from '../schemas/pet-input.schema';
import { changePet } from './change-pet';

export const setPetStatus = createServerFn({ method: 'POST' })
    .validator(petStatusChangeSchema)
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await changePet(createServerApiClient(), {
                path: `/pets/${encodeURIComponent(data.petId)}/${data.action}`,
                method: 'POST',
            }),
    );
