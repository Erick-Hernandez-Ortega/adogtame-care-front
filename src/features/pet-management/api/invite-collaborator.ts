import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { type CreatedInvitation, createdInvitationSchema } from '../model/invitation';
import { petIdSchema } from '../model/pet-id';

export const inviteCollaborator = createServerFn({ method: 'POST' })
    .validator(z.strictObject({ petId: petIdSchema, email: z.string().max(508) }))
    .handler(
        async ({ data }): Promise<ApiResult<CreatedInvitation>> =>
            await toApiResult(
                (): Promise<CreatedInvitation> =>
                    createServerApiClient().request({
                        path: `/pets/${encodeURIComponent(data.petId)}/invitations`,
                        method: 'POST',
                        body: { email: data.email },
                        schema: createdInvitationSchema,
                    }),
            ),
    );
