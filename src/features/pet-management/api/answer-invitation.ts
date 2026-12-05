import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import {
    type AnsweredInvitation,
    answeredInvitationSchema,
    invitationIdSchema,
} from '../model/invitation';

export const answerInvitation = createServerFn({ method: 'POST' })
    .validator(
        z.strictObject({
            invitationId: invitationIdSchema,
            action: z.enum(['accept', 'reject', 'cancel']),
        }),
    )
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
