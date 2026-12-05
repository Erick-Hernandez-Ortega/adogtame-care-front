import { z } from 'zod';

import type {
    ActivityLog,
    CareHistoryQuery,
    CareReportQuery,
    CareTarget,
    RoutineSave,
} from '../contracts/care-inputs.contract';
import { isReportPeriod } from '../utils/is-report-period';
import { routineTypeSchema } from './care-routine.schema';

export const careTargetSchema: z.ZodType<CareTarget> = z.strictObject({ petId: z.guid() });

export const careHistoryQuerySchema: z.ZodType<CareHistoryQuery> = z
    .strictObject({
        petId: z.guid(),
        routineId: z.guid().optional(),
        from: z.iso.date().optional(),
        to: z.iso.date().optional(),
    })
    .refine(({ from, to }): boolean => from === undefined || to === undefined || from <= to);

export const careReportQuerySchema: z.ZodType<CareReportQuery> = z
    .strictObject({ petId: z.guid(), from: z.iso.date(), to: z.iso.date() })
    .refine(({ from, to }): boolean => isReportPeriod(from, to));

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
