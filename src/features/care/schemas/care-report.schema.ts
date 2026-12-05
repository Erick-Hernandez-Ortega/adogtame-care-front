import { z } from 'zod';

import type { RoutineReportSummary } from '../contracts/care-report.contract';

const counts = { expected: z.number(), completed: z.number(), missed: z.number() };

export const routineReportSummarySchema: z.ZodType<RoutineReportSummary> = z.object({
    routineId: z.string(),
    days: z.array(z.object({ ...counts, localDay: z.string() })),
    weeks: z.array(z.object({ ...counts, weekStart: z.string() })),
});
