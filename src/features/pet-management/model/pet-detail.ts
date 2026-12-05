import { z } from 'zod';

import type { BirthInformation } from './pet-registration';
import { type PetSummary, petSummaryShape } from './pet-summary';

/** A pet as returned by `GET /pets/:petId`. */
export interface PetDetail extends PetSummary {
    birthInformation: BirthInformation;
    color: string | null;
    distinctiveMarks: string | null;
    microchip: string | null;
}

export const petDetailSchema: z.ZodType<PetDetail> = z.object({
    ...petSummaryShape,
    birthInformation: z.object({
        date: z.string(),
        accuracy: z.enum(['EXACT', 'APPROXIMATE']),
    }),
    color: z.string().nullable(),
    distinctiveMarks: z.string().nullable(),
    microchip: z.string().nullable(),
});

/** Only owners of an active pet may change it. */
export function canManagePet(pet: Pick<PetDetail, 'role' | 'status'>): boolean {
    return pet.role === 'OWNER' && pet.status === 'ACTIVE';
}
