import { z } from 'zod';

import type { PetDetail } from '../contracts/pet.contract';
import { petSummaryShape } from './pet-summary.schema';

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
