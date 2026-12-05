import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { petRegistrationSchema } from '../model/pet-registration';
import { createPet, type PetCreationResult } from './create-pet';

export const registerPet = createServerFn({ method: 'POST' })
    .validator(petRegistrationSchema)
    .handler(
        async ({ data }): Promise<PetCreationResult> =>
            await createPet(createServerApiClient(), data),
    );
