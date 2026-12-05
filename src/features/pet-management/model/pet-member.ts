import { z } from 'zod';

import type { PetRole } from './pet-summary';

/** A member as returned by `GET /pets/:petId/members`. */
export interface PetMemberRecord {
    membershipId: string;
    accountId: string;
    role: PetRole;
    email: string;
}

export interface PetMember {
    membershipId: string;
    role: PetRole;
    email: string;
    /** Whether the membership belongs to the account of the session. */
    isCurrentAccount: boolean;
}

export const petMemberRecordSchema: z.ZodType<PetMemberRecord> = z.object({
    membershipId: z.string().min(1),
    accountId: z.string(),
    role: z.enum(['OWNER', 'COLLABORATOR']),
    email: z.string(),
});
