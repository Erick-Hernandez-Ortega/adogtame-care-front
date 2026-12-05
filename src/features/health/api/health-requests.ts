import { z } from 'zod';

import type { ApiRequest } from '@/shared/api/types/api-client.types';

import type { RecordChange, RecordSave, RecordTarget } from '../contracts/health-inputs.contract';
import type { RecordValues } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import type { RecordField, RecordKind, RecordTransition } from '../types/record-kind.types';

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

/** The fields of the kind, plus those of a correction that the form offered. */
function getSentFields(save: RecordSave): RecordField[] {
    const { fields, correctionFields }: RecordKind = HEALTH_KINDS[save.kind];

    if (save.recordId === undefined) {
        return fields;
    }

    const offered: RecordField[] = (correctionFields ?? []).filter(
        (field: RecordField): boolean => field.name in save.values,
    );

    return [...fields, ...offered];
}

/** Creation omits empty values. Correction sends them as `null`, which clears them. */
export function buildSaveRequest(save: RecordSave): ApiRequest<unknown> {
    const values: RecordValues = pickValues(getSentFields(save), save.values);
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
