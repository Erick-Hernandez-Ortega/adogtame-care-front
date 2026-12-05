import { z } from 'zod';

import type { RecordValues } from '../model/parse-record-form';
import type { HealthKindId } from '../model/record-kind';
import type { RecordChange, RecordSave, RecordTarget } from './health-requests';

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
