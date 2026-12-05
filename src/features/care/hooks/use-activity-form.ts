import { type FormEvent, useState } from 'react';
import { toast } from 'sonner';

import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { focusFirstInvalidField, readFormValues } from '@/shared/form/form-elements';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { buildPetKey } from '@/shared/query/build-pet-key';

import { logCareActivity } from '../api/log-care-activity';
import { parseActivityForm } from '../mappers/parse-activity-form';
import { getCareErrorMessage } from '../messages/get-care-error-message';
import type {
    ActivityErrors,
    ActivityFormOptions,
    ActivityFormState,
    ParsedActivityForm,
} from '../types/care-form.types';

export function useActivityForm(options: ActivityFormOptions): ActivityFormState {
    const { run, ...action }: ApiAction = useApiAction(
        getCareErrorMessage,
        buildPetKey(options.petId, 'care'),
    );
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
