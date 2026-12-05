import type { FormEvent } from 'react';

import type { Credentials } from '../contracts/credentials.contract';

export interface CredentialsFieldErrors {
    email?: string;
    password?: string;
}

export interface CredentialsFormOptions {
    validate: (credentials: Credentials) => CredentialsFieldErrors;
    /** Resolves with an error code, or `null` when it worked. */
    send: (credentials: Credentials) => Promise<string | null>;
    getErrorMessage: (code: string) => string;
}

export interface CredentialsFormState {
    fieldErrors: CredentialsFieldErrors;
    errorMessage: string | null;
    isSubmitting: boolean;
    /** False until hydrated, so the browser never submits the form on its own. */
    isReady: boolean;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export interface RegistrationFormState extends CredentialsFormState {
    /** The account exists but has no session: the user has to log in. */
    isAwaitingLogin: boolean;
}
