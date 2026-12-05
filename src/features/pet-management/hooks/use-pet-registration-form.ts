import { useHydrated, useRouter } from '@tanstack/react-router';
import { type FormEvent, useState } from 'react';
import { toast } from 'sonner';

import { CLIENT_ERROR_CODES } from '@/shared/api/api-error';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetCreationResult } from '../api/create-pet';
import { registerPet } from '../api/register-pet';
import { getCurrentUtcDate } from '../model/get-current-utc-date';
import { getPetErrorMessage } from '../model/get-pet-error-message';
import { type ParsedPetForm, parsePetForm } from '../model/parse-pet-form';
import type { PetRegistration } from '../model/pet-registration';
import type { PetFieldErrors } from '../model/validate-pet-form';
import { focusFirstInvalidField, readFormValues } from './pet-form-elements';

export interface PetRegistrationFormState {
    fieldErrors: PetFieldErrors;
    errorMessage: string | null;
    isSubmitting: boolean;
    /** False until hydrated, so the browser never submits the form on its own. */
    isReady: boolean;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export function usePetRegistrationForm(): PetRegistrationFormState {
    const router: ReturnType<typeof useRouter> = useRouter();
    const isReady: boolean = useHydrated();
    const [fieldErrors, setFieldErrors] = useState<PetFieldErrors>({});
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    async function send(registration: PetRegistration): Promise<void> {
        setIsSubmitting(true);

        const result: PetCreationResult = await registerPet({ data: registration }).catch(
            (): PetCreationResult => ({
                isSuccessful: false,
                errorCode: CLIENT_ERROR_CODES.network,
            }),
        );

        if (result.isSuccessful) {
            toast.success(m.pet_registered({ name: result.name }));
        } else if (result.errorCode !== 'UNAUTHENTICATED') {
            setErrorMessage(getPetErrorMessage(result.errorCode));
            setIsSubmitting(false);

            return;
        }

        // Cached lists are outdated, or belong to a session that ended.
        router.clearCache();
        await router.navigate({ to: result.isSuccessful ? '/dashboard' : '/login' });
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const parsed: ParsedPetForm = parsePetForm(readFormValues(form), getCurrentUtcDate());

        setFieldErrors(parsed.isValid ? {} : parsed.errors);
        setErrorMessage(null);

        if (!parsed.isValid) {
            focusFirstInvalidField(form, parsed.errors);

            return;
        }

        await send(parsed.registration);
    }

    return { fieldErrors, errorMessage, isSubmitting, isReady, handleSubmit };
}
