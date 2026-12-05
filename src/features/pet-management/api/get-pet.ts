import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import type { PetDetail } from '../model/pet-detail';
import { petIdSchema } from '../model/pet-id';
import { fetchPet } from './fetch-pet';

export const getPet = createServerFn({ method: 'GET' })
    .validator(z.strictObject({ petId: petIdSchema }))
    .handler(
        async ({ data }): Promise<ApiResult<PetDetail>> =>
            await fetchPet(createServerApiClient(), data.petId),
    );
