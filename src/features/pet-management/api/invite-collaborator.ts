import { createServerFn } from '@tanstack/react-start';

import { toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { CreatedInvitation } from '../contracts/invitation.contract';
import { createdInvitationSchema } from '../schemas/invitation.schema';
import { invitationRequestSchema } from '../schemas/pet-input.schema';

export const inviteCollaborator = createServerFn({ method: 'POST' })
    .validator(invitationRequestSchema)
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
