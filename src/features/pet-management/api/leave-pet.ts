import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { petIdSchema } from '../model/pet-id';
import { changePet } from './change-pet';

export const leavePet = createServerFn({ method: 'POST' })
    .validator(z.strictObject({ petId: petIdSchema }))
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await changePet(createServerApiClient(), {
                path: `/pets/${encodeURIComponent(data.petId)}/leave`,
                method: 'POST',
            }),
    );
