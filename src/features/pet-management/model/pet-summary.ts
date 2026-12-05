import { z } from 'zod';

export type PetSpecies = 'DOG' | 'CAT';

export type PetSex = 'MALE' | 'FEMALE' | 'UNKNOWN';

export type PetRole = 'OWNER' | 'COLLABORATOR';

export type PetStatus = 'ACTIVE' | 'ARCHIVED';

export interface PetBreed {
    name: string;
    kind: 'KNOWN' | 'CUSTOM';
}

/** A pet as listed by `GET /pets`. */
export interface PetSummary {
    id: string;
    name: string;
    species: PetSpecies;
    breed: PetBreed;
    sex: PetSex;
    role: PetRole;
    status: PetStatus;
}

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
