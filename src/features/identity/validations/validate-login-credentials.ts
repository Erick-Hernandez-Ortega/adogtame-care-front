import { m } from '@/shared/i18n/paraglide/messages.js';

import type { Credentials } from '../contracts/credentials.contract';
import type { CredentialsFieldErrors } from '../types/credentials-form.types';
import { buildFieldErrors } from './build-field-errors';
import { validateEmail } from './validate-email';

/** Login only requires a password: its rules apply when the account is created. */
export function validateLoginCredentials({ email, password }: Credentials): CredentialsFieldErrors {
    return buildFieldErrors(
        validateEmail(email),
        password === '' ? m.identity_password_required() : undefined,
    );
}
