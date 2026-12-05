import type { Credentials } from './credentials';
import { buildFieldErrors, type CredentialsFieldErrors } from './credentials-field-errors';
import { getPasswordRuleMessage } from './get-password-rule-message';
import { meetsPasswordPolicy } from './password-policy';
import { validateEmail } from './validate-email';

export function validateRegistration({ email, password }: Credentials): CredentialsFieldErrors {
    return buildFieldErrors(
        validateEmail(email),
        meetsPasswordPolicy(password) ? undefined : getPasswordRuleMessage(),
    );
}
