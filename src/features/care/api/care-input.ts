import { z } from 'zod';

import { type RoutineDraft, routineTypeSchema } from '../model/care-routine';
import type { ActivityDraft } from '../model/parse-activity-form';

export interface RoutineSave {
    petId: string;
    /** Absent for a new routine. */
    routineId?: string | undefined;
    routine: RoutineDraft;
    /** Time zone of the creator. A correction keeps the stored one. */
    timezone: string;
}

export interface ActivityLog extends ActivityDraft {
    petId: string;
    routineId: string;
}

const routine = z.strictObject({
    type: routineTypeSchema,
    title: z.string().max(510),
    instructions: z.string().max(4000).nullable(),
    frequency: z.strictObject({
        period: z.enum(['DAILY', 'WEEKLY']),
        timesPerPeriod: z.number().int().positive().max(1000),
        suggestedTimes: z.array(z.string().max(5)).max(24),
        weekdays: z
            .array(
                z.enum([
                    'MONDAY',
                    'TUESDAY',
                    'WEDNESDAY',
                    'THURSDAY',
                    'FRIDAY',
                    'SATURDAY',
                    'SUNDAY',
                ]),
            )
            .max(7),
    }),
});

export const routineSaveSchema: z.ZodType<RoutineSave> = z.strictObject({
    petId: z.guid(),
    routineId: z.guid().optional(),
    routine,
    timezone: z.string().min(1).max(100),
});

export const activityLogSchema: z.ZodType<ActivityLog> = z.strictObject({
    petId: z.guid(),
    routineId: z.guid(),
    completedAt: z.iso.datetime(),
    timezone: z.string().min(1).max(100),
    notes: z.string().max(4000).nullable(),
});
