import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { petMemberChangeSchema } from '../schemas/pet-input.schema';
import type { PetChange } from '../types/pet-change.types';
import { changePet } from './change-pet';

export const changePetMember = createServerFn({ method: 'POST' })
    .validator(petMemberChangeSchema)
    .handler(async ({ data }): Promise<ApiResult<null>> => {
        const member: string = `/pets/${encodeURIComponent(data.petId)}/members/${encodeURIComponent(data.membershipId)}`;
        const change: PetChange =
            data.action === 'promote'
                ? { path: `${member}/promote`, method: 'POST' }
                : { path: member, method: 'DELETE' };

        return await changePet(createServerApiClient(), change);
    });
