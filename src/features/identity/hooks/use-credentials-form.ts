import { useHydrated } from '@tanstack/react-router';
import { type FormEvent, useState } from 'react';

import { CLIENT_ERROR_CODES } from '@/shared/api/constants/api-error.constants';

import type { Credentials } from '../contracts/credentials.contract';
import type {
    CredentialsFieldErrors,
    CredentialsFormOptions,
    CredentialsFormState,
} from '../types/credentials-form.types';

function readCredentials(form: HTMLFormElement): Credentials {
    const data: FormData = new FormData(form);

    return { email: String(data.get('email')).trim(), password: String(data.get('password')) };
}

function focusFirstInvalidField(form: HTMLFormElement, errors: CredentialsFieldErrors): void {
    const name: string | undefined = Object.keys(errors)[0];
    const field: Element | null = form.querySelector(`[name="${name}"]`);

    if (field instanceof HTMLInputElement) {
        field.focus();
    }
}

/** Validation, submission and error state of a form with email and password. */
export function useCredentialsForm(options: CredentialsFormOptions): CredentialsFormState {
    const isReady: boolean = useHydrated();
    const [fieldErrors, setFieldErrors] = useState<CredentialsFieldErrors>({});
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    async function send(credentials: Credentials): Promise<void> {
        setIsSubmitting(true);

        const errorCode: string | null = await options
            .send(credentials)
            .catch((): string => CLIENT_ERROR_CODES.network);

        // On success the page changes, so the button stays blocked until then.
        if (errorCode !== null) {
            setErrorMessage(options.getErrorMessage(errorCode));
            setIsSubmitting(false);
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const credentials: Credentials = readCredentials(form);
        const errors: CredentialsFieldErrors = options.validate(credentials);

        setFieldErrors(errors);
        setErrorMessage(null);

        if (Object.keys(errors).length > 0) {
            focusFirstInvalidField(form, errors);

            return;
        }

        await send(credentials);
    }

    return { fieldErrors, errorMessage, isSubmitting, isReady, handleSubmit };
}
