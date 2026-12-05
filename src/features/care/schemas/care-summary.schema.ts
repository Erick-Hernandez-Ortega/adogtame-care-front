import { z } from 'zod';

import type { RoutineSummary } from '../contracts/care-summary.contract';

const counts = { expected: z.number(), completed: z.number() };

export const routineSummarySchema: z.ZodType<RoutineSummary> = z.object({
    routineId: z.string(),
    days: z.array(z.object({ ...counts, localDay: z.string() })),
    weeks: z.array(z.object({ ...counts, weekStart: z.string() })),
});
