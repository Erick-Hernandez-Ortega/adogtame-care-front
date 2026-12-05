import { z } from 'zod';

import type { CareActivity } from '../contracts/care-activity.contract';

export const careActivitySchema: z.ZodType<CareActivity> = z.object({
    id: z.string().min(1),
    routineId: z.string(),
    completedAt: z.string(),
    timezone: z.string(),
    localDay: z.string(),
    notes: z.string().nullable(),
});
