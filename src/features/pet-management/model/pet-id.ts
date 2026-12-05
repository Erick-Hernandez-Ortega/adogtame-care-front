import { z } from 'zod';

export const petIdSchema: z.ZodType<string> = z.guid();
