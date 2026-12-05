import type { Credentials } from '../contracts/credentials.contract';
import { getPasswordRuleMessage } from '../messages/get-password-rule-message';
import type { CredentialsFieldErrors } from '../types/credentials-form.types';
import { buildFieldErrors } from './build-field-errors';
import { meetsPasswordPolicy } from './meets-password-policy';
import { validateEmail } from './validate-email';

export function validateRegistration({ email, password }: Credentials): CredentialsFieldErrors {
    return buildFieldErrors(
        validateEmail(email),
        meetsPasswordPolicy(password) ? undefined : getPasswordRuleMessage(),
    );
}
