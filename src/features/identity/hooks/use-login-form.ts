import { useHydrated, useRouter } from '@tanstack/react-router';
import { type FormEvent, useState } from 'react';

import { CLIENT_ERROR_CODES } from '@/shared/api/api-error';

import { logIn } from '../api/log-in';
import type { LoginResult } from '../api/perform-login';
import { getLoginErrorMessage } from '../model/get-login-error-message';
import type { LoginCredentials } from '../model/login-credentials';
import {
    type LoginFieldErrors,
    validateLoginCredentials,
} from '../model/validate-login-credentials';

export interface LoginForm {
    fieldErrors: LoginFieldErrors;
    errorMessage: string | null;
    isSubmitting: boolean;
    /** False until hydrated, so the browser never submits the form on its own. */
    isReady: boolean;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

function readCredentials(form: HTMLFormElement): LoginCredentials {
    const data: FormData = new FormData(form);

    return { email: String(data.get('email')).trim(), password: String(data.get('password')) };
}

function focusFirstInvalidField(form: HTMLFormElement, errors: LoginFieldErrors): void {
    const name: string | undefined = Object.keys(errors)[0];
    const field: Element | null = form.querySelector(`[name="${name}"]`);

    if (field instanceof HTMLInputElement) {
        field.focus();
    }
}

export function useLoginForm(): LoginForm {
    const router: ReturnType<typeof useRouter> = useRouter();
    const isReady: boolean = useHydrated();
    const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    async function sendCredentials(credentials: LoginCredentials): Promise<void> {
        setIsSubmitting(true);

        try {
            const result: LoginResult = await logIn({ data: credentials });

            if (result.isSuccessful) {
                await router.navigate({ to: '/', replace: true });

                return;
            }

            setErrorMessage(getLoginErrorMessage(result.errorCode));
        } catch {
            setErrorMessage(getLoginErrorMessage(CLIENT_ERROR_CODES.network));
        }

        setIsSubmitting(false);
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const credentials: LoginCredentials = readCredentials(form);
        const errors: LoginFieldErrors = validateLoginCredentials(credentials);

        setFieldErrors(errors);
        setErrorMessage(null);

        if (Object.keys(errors).length > 0) {
            focusFirstInvalidField(form, errors);

            return;
        }

        await sendCredentials(credentials);
    }

    return { fieldErrors, errorMessage, isSubmitting, isReady, handleSubmit };
}
