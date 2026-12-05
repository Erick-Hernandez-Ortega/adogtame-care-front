import { type FormEvent, useState } from 'react';

import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { focusFirstInvalidField, readFormValues } from '@/shared/form/form-elements';

import { parsePetForm } from '../mappers/parse-pet-form';
import { getPetErrorMessage } from '../messages/get-pet-error-message';
import type {
    ParsedPetForm,
    PetFieldErrors,
    PetFormOptions,
    PetFormState,
} from '../types/pet-form.types';

export function usePetForm<Saved>({ send, onSaved }: PetFormOptions<Saved>): PetFormState {
    const { run, ...action }: ApiAction = useApiAction(getPetErrorMessage);
    const [fieldErrors, setFieldErrors] = useState<PetFieldErrors>({});

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const parsed: ParsedPetForm = parsePetForm(readFormValues(form), getCurrentUtcDate());

        setFieldErrors(parsed.isValid ? {} : parsed.errors);

        if (!parsed.isValid) {
            focusFirstInvalidField(form, parsed.errors);

            return;
        }

        await run((): Promise<ApiResult<Saved>> => send(parsed.registration), onSaved);
    }

    return { ...action, fieldErrors, handleSubmit };
}
