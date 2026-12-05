import { z } from 'zod';

import type { AnsweredInvitation, CreatedInvitation } from '../contracts/invitation.contract';

export const invitationIdSchema: z.ZodType<string> = z.guid();

export const createdInvitationSchema: z.ZodType<CreatedInvitation> = z.object({
    id: z.string().min(1),
    email: z.string(),
    expiresAt: z.string(),
});

export const answeredInvitationSchema: z.ZodType<AnsweredInvitation> = z.object({
    petId: z.string().min(1),
});
