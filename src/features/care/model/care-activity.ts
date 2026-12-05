import { z } from 'zod';

/** A completed activity, as returned by `GET /pets/:petId/care/activities`. */
export interface CareActivity {
    id: string;
    routineId: string;
    completedAt: string;
    timezone: string;
    localDay: string;
    notes: string | null;
}

export const careActivitySchema: z.ZodType<CareActivity> = z.object({
    id: z.string().min(1),
    routineId: z.string(),
    completedAt: z.string(),
    timezone: z.string(),
    localDay: z.string(),
    notes: z.string().nullable(),
});

export interface CareHistoryEntry extends CareActivity {
    routineTitle: string;
}
