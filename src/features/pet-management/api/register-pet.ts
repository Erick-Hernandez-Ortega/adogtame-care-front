import { createServerFn } from '@tanstack/react-start';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { petRegistrationSchema } from '../model/pet-registration';
import { createPet, type SavedPet } from './create-pet';

export const registerPet = createServerFn({ method: 'POST' })
    .validator(petRegistrationSchema)
    .handler(
        async ({ data }): Promise<ApiResult<SavedPet>> =>
            await createPet(createServerApiClient(), data),
    );
