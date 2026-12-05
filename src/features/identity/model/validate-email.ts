import { m } from '@/shared/i18n/paraglide/messages.js';

// Mirrors the backend rule, only to give early feedback.
const EMAIL_FORMAT: RegExp = /^[^\s@]+@[^\s@]+$/;

/** Translated problem of an email, or `undefined` when it can be sent. */
export function validateEmail(email: string): string | undefined {
    const trimmedEmail: string = email.trim();

    if (trimmedEmail === '') {
        return m.identity_email_required();
    }

    if (!EMAIL_FORMAT.test(trimmedEmail)) {
        return m.identity_email_invalid();
    }

    return undefined;
}
