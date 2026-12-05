import { z } from 'zod';

export const invitationIdSchema: z.ZodType<string> = z.guid();

export interface CreatedInvitation {
    id: string;
    email: string;
    expiresAt: string;
}

export const createdInvitationSchema: z.ZodType<CreatedInvitation> = z.object({
    id: z.string().min(1),
    email: z.string(),
    expiresAt: z.string(),
});

/** The invitation after accepting, rejecting or cancelling it. */
export interface AnsweredInvitation {
    petId: string;
}

export const answeredInvitationSchema: z.ZodType<AnsweredInvitation> = z.object({
    petId: z.string().min(1),
});
