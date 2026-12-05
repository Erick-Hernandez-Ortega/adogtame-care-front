import { z } from 'zod';

import type { PetSummary } from '../contracts/pet.contract';

export const petSummaryShape = {
    id: z.string().min(1),
    name: z.string(),
    species: z.enum(['DOG', 'CAT']),
    breed: z.object({ name: z.string(), kind: z.enum(['KNOWN', 'CUSTOM']) }),
    sex: z.enum(['MALE', 'FEMALE', 'UNKNOWN']),
    role: z.enum(['OWNER', 'COLLABORATOR']),
    status: z.enum(['ACTIVE', 'ARCHIVED']),
};

export const petSummarySchema: z.ZodType<PetSummary> = z.object(petSummaryShape);
