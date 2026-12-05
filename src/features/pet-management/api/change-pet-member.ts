import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { petIdSchema } from '../model/pet-id';
import { changePet, type PetChange } from './change-pet';

export const changePetMember = createServerFn({ method: 'POST' })
    .validator(
        z.strictObject({
            petId: petIdSchema,
            membershipId: z.guid(),
            action: z.enum(['promote', 'remove']),
        }),
    )
    .handler(async ({ data }): Promise<ApiResult<null>> => {
        const member: string = `/pets/${encodeURIComponent(data.petId)}/members/${encodeURIComponent(data.membershipId)}`;
        const change: PetChange =
            data.action === 'promote'
                ? { path: `${member}/promote`, method: 'POST' }
                : { path: member, method: 'DELETE' };

        return await changePet(createServerApiClient(), change);
    });
