import { type FormEvent, useState } from 'react';

import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { focusFirstInvalidField } from '@/shared/form/form-elements';
import { buildPetKey } from '@/shared/query/build-pet-key';

import { saveCareRoutine } from '../api/save-care-routine';
import { parseRoutineForm } from '../mappers/parse-routine-form';
import { getCareErrorMessage } from '../messages/get-care-error-message';
import type {
    ParsedRoutineForm,
    RoutineErrors,
    RoutineFormOptions,
    RoutineFormState,
} from '../types/care-form.types';

export function useRoutineForm({ petId, routine, onDone }: RoutineFormOptions): RoutineFormState {
    const { run, ...action }: ApiAction = useApiAction(
        getCareErrorMessage,
        buildPetKey(petId, 'care'),
    );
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
