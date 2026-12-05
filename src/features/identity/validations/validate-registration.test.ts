import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { getRegistrationErrorMessage } from '../messages/get-registration-error-message';
import { meetsPasswordPolicy } from './meets-password-policy';
import { validateRegistration } from './validate-registration';

describe('registration rules', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
    });

    it('accepts passwords from 12 to 128 characters', (): void => {
        expect(meetsPasswordPolicy('a'.repeat(11))).toBe(false);
        expect(meetsPasswordPolicy('a'.repeat(12))).toBe(true);
        expect(meetsPasswordPolicy('a'.repeat(128))).toBe(true);
        expect(meetsPasswordPolicy('a'.repeat(129))).toBe(false);
    });

    it('counts characters like the backend does', (): void => {
        expect(meetsPasswordPolicy('🐶'.repeat(11))).toBe(false);
        expect(meetsPasswordPolicy('🐶'.repeat(12))).toBe(true);
    });

    it('explains each invalid field', (): void => {
        expect(validateRegistration({ email: 'ana', password: 'short' })).toEqual({
            email: 'Enter a valid email.',
            password: 'Between 12 and 128 characters.',
        });
    });

    it('translates a repeated email', (): void => {
        expect(getRegistrationErrorMessage('EMAIL_ALREADY_REGISTERED')).toBe(
            'That email already has an account.',
        );
    });
});
