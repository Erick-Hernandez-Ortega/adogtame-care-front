import { m } from '@/shared/i18n/paraglide/messages.js';

import type { LoginCredentials } from './login-credentials';

export interface LoginFieldErrors {
    email?: string;
    password?: string;
}

// Mirrors the backend rule, only to give early feedback.
const EMAIL_FORMAT: RegExp = /^[^\s@]+@[^\s@]+$/;

/** Translated problem of each invalid field. An empty object means the form can be sent. */
export function validateLoginCredentials({ email, password }: LoginCredentials): LoginFieldErrors {
    const errors: LoginFieldErrors = {};
    const trimmedEmail: string = email.trim();

    if (trimmedEmail === '') {
        errors.email = m.identity_email_required();
    } else if (!EMAIL_FORMAT.test(trimmedEmail)) {
        errors.email = m.identity_email_invalid();
    }

    if (password === '') {
        errors.password = m.identity_password_required();
    }

    return errors;
}
