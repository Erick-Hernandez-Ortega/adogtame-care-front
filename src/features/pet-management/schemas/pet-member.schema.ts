import { z } from 'zod';

import type { PetMemberRecord } from '../contracts/pet-member.contract';

export const petMemberRecordSchema: z.ZodType<PetMemberRecord> = z.object({
    membershipId: z.string().min(1),
    accountId: z.string(),
    role: z.enum(['OWNER', 'COLLABORATOR']),
    email: z.string(),
});
