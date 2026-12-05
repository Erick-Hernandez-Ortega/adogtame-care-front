import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetDetail } from '../contracts/pet.contract';
import { petTargetSchema } from '../schemas/pet-input.schema';
import { fetchPet } from './fetch-pet';

export const getPet = createServerFn({ method: 'GET' })
    .validator(petTargetSchema)
    .handler(
        async ({ data }): Promise<ApiResult<PetDetail>> =>
            await fetchPet(createServerApiClient(), data.petId),
    );
