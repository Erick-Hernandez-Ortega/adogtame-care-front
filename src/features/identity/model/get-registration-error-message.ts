import { getErrorMessage } from '@/shared/api/get-error-message';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { getPasswordRuleMessage } from './get-password-rule-message';

/** Translated message for a failed registration. */
export function getRegistrationErrorMessage(code: string): string {
    switch (code) {
        case 'EMAIL_ALREADY_REGISTERED':
            return m.identity_email_already_registered();
        case 'INVALID_EMAIL':
            return m.identity_email_invalid();
        case 'INVALID_PASSWORD':
            return getPasswordRuleMessage();
        default:
            return getErrorMessage(code);
    }
}
