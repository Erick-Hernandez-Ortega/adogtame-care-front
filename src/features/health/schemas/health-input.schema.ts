import { z } from 'zod';

import type {
    RecordChange,
    RecordSave,
    RecordTarget,
    UpcomingVaccinesQuery,
} from '../contracts/health-inputs.contract';
import type { RecordValues } from '../contracts/health-record.contract';
import type { HealthKindId } from '../types/record-kind.types';

const petId: z.ZodType<string> = z.guid();

const recordId: z.ZodType<string> = z.guid();

const kind: z.ZodType<HealthKindId> = z.enum([
    'weight',
    'vaccinations',
    'medications',
    'allergies',
    'conditions',
    'visits',
]);

const values: z.ZodType<RecordValues> = z.record(z.string(), z.string().max(4000).nullable());

const action: z.ZodType<RecordChange['action']> = z.enum([
    'delete',
    'complete',
    'discontinue',
    'resolve',
    'reopen',
]);

export const recordTargetSchema: z.ZodType<RecordTarget> = z.strictObject({ petId, kind });

export const recordSaveSchema: z.ZodType<RecordSave> = z.strictObject({
    petId,
    kind,
    recordId: recordId.optional(),
    values,
});

export const recordChangeSchema: z.ZodType<RecordChange> = z.strictObject({
    petId,
    kind,
    recordId,
    action,
    values,
});

export const upcomingVaccinesSchema: z.ZodType<UpcomingVaccinesQuery> = z.strictObject({
    petIds: z.array(z.guid()).min(1).max(100),
});
