import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { getCurrentAccountId } from '@/shared/session/session.server';

import { petTargetSchema } from '../schemas/pet-input.schema';
import type { PetMember } from '../types/pet-member.types';
import { fetchPetMembers } from './fetch-pet-members';

export const listPetMembers = createServerFn({ method: 'GET' })
    .validator(petTargetSchema)
    .handler(
        async ({ data }): Promise<ApiResult<PetMember[]>> =>
            await fetchPetMembers(createServerApiClient(), data.petId, getCurrentAccountId()),
    );
