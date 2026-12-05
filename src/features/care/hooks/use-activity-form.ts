import { type FormEvent, useState } from 'react';
import { toast } from 'sonner';

import type { ApiResult } from '@/shared/api/api-result';
import { type ApiAction, useApiAction } from '@/shared/api/use-api-action';
import { focusFirstInvalidField, readFormValues } from '@/shared/form/form-elements';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { logCareActivity } from '../api/log-care-activity';
import { getCareErrorMessage } from '../model/get-care-error-message';
import {
    type ActivityErrors,
    type ParsedActivityForm,
    parseActivityForm,
} from '../model/parse-activity-form';

export interface ActivityFormOptions {
    petId: string;
    routineId: string;
    onDone: () => void;
}

export interface ActivityFormState extends Omit<ApiAction, 'run'> {
    fieldErrors: ActivityErrors;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export function useActivityForm(options: ActivityFormOptions): ActivityFormState {
    const { run, ...action }: ApiAction = useApiAction(getCareErrorMessage);
    const [fieldErrors, setFieldErrors] = useState<ActivityErrors>({});

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const parsed: ParsedActivityForm = parseActivityForm(
            readFormValues(form),
            Intl.DateTimeFormat().resolvedOptions().timeZone,
            new Date(),
        );

        setFieldErrors(parsed.isValid ? {} : parsed.errors);

        if (!parsed.isValid) {
            focusFirstInvalidField(form, parsed.errors);

            return;
        }

        const { petId, routineId }: ActivityFormOptions = options;

        await run(
            (): Promise<ApiResult<null>> =>
                logCareActivity({ data: { petId, routineId, ...parsed.activity } }),
            (): void => {
                toast.success(m.care_activity_saved());
                options.onDone();
            },
        );
    }

    return { ...action, fieldErrors, handleSubmit };
}
