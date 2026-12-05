import { createServerFn } from '@tanstack/react-start';

import { toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { AnsweredInvitation } from '../contracts/invitation.contract';
import { answeredInvitationSchema } from '../schemas/invitation.schema';
import { invitationAnswerSchema } from '../schemas/pet-input.schema';

export const answerInvitation = createServerFn({ method: 'POST' })
    .validator(invitationAnswerSchema)
    .handler(
        async ({ data }): Promise<ApiResult<AnsweredInvitation>> =>
            await toApiResult(
                (): Promise<AnsweredInvitation> =>
                    createServerApiClient().request({
                        path: `/pet-invitations/${encodeURIComponent(data.invitationId)}/${data.action}`,
                        method: 'POST',
                        schema: answeredInvitationSchema,
                    }),
            ),
    );
