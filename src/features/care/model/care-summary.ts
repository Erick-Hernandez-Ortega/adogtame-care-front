import { z } from 'zod';

export interface CareCounts {
    expected: number;
    completed: number;
}

export interface CareDay extends CareCounts {
    localDay: string;
}

export interface CareWeek extends CareCounts {
    weekStart: string;
}

/** Progress of one routine, as returned by `GET /pets/:petId/care/summary`. */
export interface RoutineSummary {
    routineId: string;
    days: CareDay[];
    weeks: CareWeek[];
}

const counts = { expected: z.number(), completed: z.number() };

export const routineSummarySchema: z.ZodType<RoutineSummary> = z.object({
    routineId: z.string(),
    days: z.array(z.object({ ...counts, localDay: z.string() })),
    weeks: z.array(z.object({ ...counts, weekStart: z.string() })),
});
