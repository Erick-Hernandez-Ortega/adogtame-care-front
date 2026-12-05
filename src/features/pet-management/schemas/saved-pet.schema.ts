import { z } from 'zod';

import type { SavedPet } from '../contracts/pet.contract';

export const savedPetSchema: z.ZodType<SavedPet> = z.object({ id: z.string(), name: z.string() });
