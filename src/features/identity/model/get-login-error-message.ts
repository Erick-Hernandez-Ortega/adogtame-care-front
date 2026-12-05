import { getErrorMessage } from '@/shared/api/get-error-message';
import { m } from '@/shared/i18n/paraglide/messages.js';

/** Translated message for a failed login. */
export function getLoginErrorMessage(code: string): string {
    switch (code) {
        case 'INVALID_CREDENTIALS':
            return m.identity_invalid_credentials();
        case 'INVALID_EMAIL':
            return m.identity_email_invalid();
        default:
            return getErrorMessage(code);
    }
}
