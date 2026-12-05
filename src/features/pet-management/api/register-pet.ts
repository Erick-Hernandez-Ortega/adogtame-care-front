import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { SavedPet } from '../contracts/pet.contract';
import { petRegistrationSchema } from '../schemas/pet-registration.schema';
import { createPet } from './create-pet';

export const registerPet = createServerFn({ method: 'POST' })
    .validator(petRegistrationSchema)
    .handler(
        async ({ data }): Promise<ApiResult<SavedPet>> =>
            await createPet(createServerApiClient(), data),
    );
