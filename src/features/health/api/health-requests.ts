import { z } from 'zod';

import type { ApiRequest } from '@/shared/api/api-client';

import { HEALTH_KINDS } from '../model/health-kinds';
import type { RecordValues } from '../model/parse-record-form';
import type { RecordField } from '../model/record-field';
import type { HealthKindId, RecordTransition, RecordTransitionId } from '../model/record-kind';

export interface RecordTarget {
    petId: string;
    kind: HealthKindId;
}

export interface RecordSave extends RecordTarget {
    /** Absent for a new record. */
    recordId?: string | undefined;
    values: RecordValues;
}

export interface RecordChange extends RecordTarget {
    recordId: string;
    action: RecordTransitionId | 'delete';
    values: RecordValues;
}

export function buildCollectionPath({ petId, kind }: RecordTarget): string {
    return `/pets/${encodeURIComponent(petId)}/health/${HEALTH_KINDS[kind].resource}`;
}

function pickValues(fields: RecordField[], values: RecordValues): RecordValues {
    return Object.fromEntries(
        fields.map((field: RecordField): [string, string | null] => [
            field.name,
            values[field.name] ?? null,
        ]),
    );
}

/** Creation omits empty values. Correction sends them as `null`, which clears them. */
export function buildSaveRequest(save: RecordSave): ApiRequest<unknown> {
    const values: RecordValues = pickValues(HEALTH_KINDS[save.kind].fields, save.values);
    const schema: z.ZodType<unknown> = z.unknown();

    if (save.recordId === undefined) {
        const body: object = Object.fromEntries(
            Object.entries(values).filter(([, value]): boolean => value !== null),
        );

        return { path: buildCollectionPath(save), method: 'POST', body, schema };
    }

    const path: string = `${buildCollectionPath(save)}/${encodeURIComponent(save.recordId)}`;

    return { path, method: 'PATCH', body: values, schema };
}

/** Deletion, or a change of state with its own endpoint. */
export function buildChangeRequest(change: RecordChange): ApiRequest<unknown> {
    const path: string = `${buildCollectionPath(change)}/${encodeURIComponent(change.recordId)}`;
    const schema: z.ZodType<unknown> = z.unknown();

    if (change.action === 'delete') {
        return { path, method: 'DELETE', schema };
    }

    const transition: RecordTransition | undefined = HEALTH_KINDS[change.kind].transitions.find(
        (candidate: RecordTransition): boolean => candidate.id === change.action,
    );

    return {
        path: `${path}/${change.action}`,
        method: 'POST',
        body: pickValues(transition?.fields ?? [], change.values),
        schema,
    };
}
