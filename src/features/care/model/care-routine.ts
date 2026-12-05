import { z } from 'zod';

export type RoutineType = 'FEEDING' | 'WALK' | 'HYGIENE' | 'OTHER';

export type FrequencyPeriod = 'DAILY' | 'WEEKLY';

export type Weekday =
    | 'MONDAY'
    | 'TUESDAY'
    | 'WEDNESDAY'
    | 'THURSDAY'
    | 'FRIDAY'
    | 'SATURDAY'
    | 'SUNDAY';

export const WEEKDAYS: Weekday[] = [
    'MONDAY',
    'TUESDAY',
    'WEDNESDAY',
    'THURSDAY',
    'FRIDAY',
    'SATURDAY',
    'SUNDAY',
];

export interface RoutineFrequency {
    period: FrequencyPeriod;
    timesPerPeriod: number;
    suggestedTimes: string[];
    weekdays: Weekday[];
}

/** What a user writes about a routine. */
export interface RoutineDraft {
    type: RoutineType;
    title: string;
    instructions: string | null;
    frequency: RoutineFrequency;
}

export interface CareRoutine extends RoutineDraft {
    id: string;
    timezone: string;
}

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
