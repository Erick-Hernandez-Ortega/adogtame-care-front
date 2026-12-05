import { z } from 'zod';

import type {
    InvitationAnswer,
    InvitationRequest,
    PetMemberChange,
    PetStatusChange,
    PetTarget,
} from '../contracts/pet-inputs.contract';
import { invitationIdSchema } from './invitation.schema';
import { petIdSchema } from './pet-id.schema';

export const petTargetSchema: z.ZodType<PetTarget> = z.strictObject({ petId: petIdSchema });

export const petStatusChangeSchema: z.ZodType<PetStatusChange> = z.strictObject({
    petId: petIdSchema,
    action: z.enum(['archive', 'restore']),
});

export const petMemberChangeSchema: z.ZodType<PetMemberChange> = z.strictObject({
    petId: petIdSchema,
    membershipId: z.guid(),
    action: z.enum(['promote', 'remove']),
});

export const invitationRequestSchema: z.ZodType<InvitationRequest> = z.strictObject({
    petId: petIdSchema,
    email: z.string().max(508),
});

export const invitationAnswerSchema: z.ZodType<InvitationAnswer> = z.strictObject({
    invitationId: invitationIdSchema,
    action: z.enum(['accept', 'reject', 'cancel']),
});
