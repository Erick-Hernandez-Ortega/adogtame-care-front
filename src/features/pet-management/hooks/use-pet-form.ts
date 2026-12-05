import { type FormEvent, useState } from 'react';

import type { ApiResult } from '@/shared/api/api-result';
import { type ApiAction, useApiAction } from '@/shared/api/use-api-action';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { focusFirstInvalidField, readFormValues } from '@/shared/form/form-elements';

import { getPetErrorMessage } from '../model/get-pet-error-message';
import { type ParsedPetForm, parsePetForm } from '../model/parse-pet-form';
import type { PetRegistration } from '../model/pet-registration';
import type { PetFieldErrors } from '../model/validate-pet-form';

export interface PetFormOptions<Saved> {
    send: (pet: PetRegistration) => Promise<ApiResult<Saved>>;
    onSaved: (saved: Saved) => unknown;
}

export interface PetFormState extends Omit<ApiAction, 'run'> {
    fieldErrors: PetFieldErrors;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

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
