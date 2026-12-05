import { z } from 'zod';

import type { CareRoutine, RoutineFrequency } from '../contracts/care-routine.contract';
import type { RoutineType } from '../types/care.types';

export const routineTypeSchema: z.ZodType<RoutineType> = z.enum([
    'FEEDING',
    'WALK',
    'HYGIENE',
    'OTHER',
]);

export const routineFrequencySchema: z.ZodType<RoutineFrequency> = z.object({
    period: z.enum(['DAILY', 'WEEKLY']),
    timesPerPeriod: z.number().int().positive(),
    suggestedTimes: z.array(z.string()),
    weekdays: z.array(
        z.enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
    ),
});

export const careRoutineSchema: z.ZodType<CareRoutine> = z.object({
    id: z.string().min(1),
    type: routineTypeSchema,
    title: z.string(),
    instructions: z.string().nullable(),
    frequency: routineFrequencySchema,
    timezone: z.string(),
});
