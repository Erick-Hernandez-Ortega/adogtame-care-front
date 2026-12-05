import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import { getCurrentAccountId } from '@/shared/session/session.server';

import { petIdSchema } from '../model/pet-id';
import type { PetMember } from '../model/pet-member';
import { fetchPetMembers } from './fetch-pet-members';

export const listPetMembers = createServerFn({ method: 'GET' })
    .validator(z.strictObject({ petId: petIdSchema }))
    .handler(
        async ({ data }): Promise<ApiResult<PetMember[]>> =>
            await fetchPetMembers(createServerApiClient(), data.petId, getCurrentAccountId()),
    );
