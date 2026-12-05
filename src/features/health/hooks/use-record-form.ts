import { type FormEvent, useState } from 'react';

import type { ApiResult } from '@/shared/api/api-result';
import { type ApiAction, useApiAction } from '@/shared/api/use-api-action';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { focusFirstInvalidField, readFormValues } from '@/shared/form/form-elements';

import { getHealthErrorMessage } from '../model/get-health-error-message';
import type { RecordValues } from '../model/parse-record-form';
import {
    type ParsedRecordForm,
    parseRecordForm,
    type RecordErrors,
} from '../model/parse-record-form';
import type { RecordField } from '../model/record-field';

export interface RecordFormOptions {
    fields: RecordField[];
    send: (values: RecordValues) => Promise<ApiResult<null>>;
    onDone: () => void;
}

export interface RecordFormState extends Omit<ApiAction, 'run'> {
    fieldErrors: RecordErrors;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export function useRecordForm({ fields, send, onDone }: RecordFormOptions): RecordFormState {
    const { run, ...action }: ApiAction = useApiAction(getHealthErrorMessage);
    const [fieldErrors, setFieldErrors] = useState<RecordErrors>({});

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const parsed: ParsedRecordForm = parseRecordForm(
            fields,
            readFormValues(form),
            getCurrentUtcDate(),
        );

        setFieldErrors(parsed.isValid ? {} : parsed.errors);

        if (!parsed.isValid) {
            focusFirstInvalidField(form, parsed.errors);

            return;
        }

        await run((): Promise<ApiResult<null>> => send(parsed.values), onDone);
    }

    return { ...action, fieldErrors, handleSubmit };
}
