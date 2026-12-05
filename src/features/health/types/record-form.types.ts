import type { FormEvent } from 'react';

import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { RecordTarget } from '../contracts/health-inputs.contract';
import type { HealthRecord, RecordValues } from '../contracts/health-record.contract';
import type { DateRule, RecordField, RecordTransition } from './record-kind.types';

export type RecordErrors = Record<string, string>;

export type ParsedRecordForm =
    | { isValid: true; values: RecordValues }
    | { isValid: false; errors: RecordErrors };

/** The single form open on a health page, if any. */
export type ActiveForm =
    | { mode: 'create' }
    | { mode: 'edit'; recordId: string }
    | { mode: 'transition'; recordId: string; transition: RecordTransition }
    | null;

/** What the values of a form are checked against besides each field. */
export interface RecordChecks {
    rules?: DateRule[] | undefined;
    /** The record being changed. Absent when creating one. */
    stored?: HealthRecord | undefined;
}

export interface RecordFormOptions extends RecordChecks {
    /** Whose records the form changes. */
    target: RecordTarget;
    fields: RecordField[];
    send: (values: RecordValues) => Promise<ApiResult<null>>;
    onDone: () => void;
}

export interface RecordFormState extends Omit<ApiAction, 'run'> {
    fieldErrors: RecordErrors;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}
