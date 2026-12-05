import { type FormEvent, useState } from 'react';

import type { ApiResult } from '@/shared/api/api-result';
import { type ApiAction, useApiAction } from '@/shared/api/use-api-action';
import { focusFirstInvalidField } from '@/shared/form/form-elements';

import { saveCareRoutine } from '../api/save-care-routine';
import type { CareRoutine } from '../model/care-routine';
import { getCareErrorMessage } from '../model/get-care-error-message';
import {
    type ParsedRoutineForm,
    parseRoutineForm,
    type RoutineErrors,
} from '../model/parse-routine-form';

export interface RoutineFormOptions {
    petId: string;
    /** Routine being corrected. Absent when creating. */
    routine?: CareRoutine | undefined;
    onDone: () => void;
}

export interface RoutineFormState extends Omit<ApiAction, 'run'> {
    fieldErrors: RoutineErrors;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export function useRoutineForm({ petId, routine, onDone }: RoutineFormOptions): RoutineFormState {
    const { run, ...action }: ApiAction = useApiAction(getCareErrorMessage);
    const [fieldErrors, setFieldErrors] = useState<RoutineErrors>({});

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const parsed: ParsedRoutineForm = parseRoutineForm(new FormData(form));

        setFieldErrors(parsed.isValid ? {} : parsed.errors);

        if (!parsed.isValid) {
            focusFirstInvalidField(form, parsed.errors);

            return;
        }

        const timezone: string = Intl.DateTimeFormat().resolvedOptions().timeZone;

        await run(
            (): Promise<ApiResult<null>> =>
                saveCareRoutine({
                    data: { petId, routineId: routine?.id, routine: parsed.routine, timezone },
                }),
            onDone,
        );
    }

    return { ...action, fieldErrors, handleSubmit };
}
