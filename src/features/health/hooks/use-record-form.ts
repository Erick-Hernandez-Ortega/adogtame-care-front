import { type FormEvent, useState } from 'react';

import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { focusFirstInvalidField, readFormValues } from '@/shared/form/form-elements';

import { parseRecordForm } from '../mappers/parse-record-form';
import { getHealthErrorMessage } from '../messages/get-health-error-message';
import { healthRecordsQuery } from '../queries/health-records.query';
import type {
    ParsedRecordForm,
    RecordErrors,
    RecordFormOptions,
    RecordFormState,
} from '../types/record-form.types';

export function useRecordForm(options: RecordFormOptions): RecordFormState {
    const { target, fields, rules, stored, send, onDone }: RecordFormOptions = options;
    const { run, ...action }: ApiAction = useApiAction(
        getHealthErrorMessage,
        healthRecordsQuery(target).queryKey,
    );
    const [fieldErrors, setFieldErrors] = useState<RecordErrors>({});

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const parsed: ParsedRecordForm = parseRecordForm(
            fields,
            readFormValues(form),
            getCurrentUtcDate(),
            { rules, stored },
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
