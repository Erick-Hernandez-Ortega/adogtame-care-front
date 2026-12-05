import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { getLoginErrorMessage } from '../messages/get-login-error-message';
import { validateLoginCredentials } from './validate-login-credentials';

describe('login rules', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
    });

    it('requires both fields', (): void => {
        expect(validateLoginCredentials({ email: '  ', password: '' })).toEqual({
            email: 'Enter your email.',
            password: 'Enter your password.',
        });
    });

    it('rejects an email without a domain', (): void => {
        expect(validateLoginCredentials({ email: 'ana', password: 'x' })).toEqual({
            email: 'Enter a valid email.',
        });
    });

    it('accepts any password length, as the backend does on login', (): void => {
        expect(validateLoginCredentials({ email: ' ana@example.test ', password: 'x' })).toEqual(
            {},
        );
    });

    it('translates the backend codes', (): void => {
        expect(getLoginErrorMessage('INVALID_CREDENTIALS')).toBe('Incorrect email or password.');
        expect(getLoginErrorMessage('RATE_LIMIT_EXCEEDED')).toBe(
            'Too many attempts. Wait a moment and try again.',
        );
    });
});
