import { describe, expect, it } from 'vitest';

import { buildSessionCookieOptions } from './build-session-cookie-options';

describe('buildSessionCookieOptions', (): void => {
    it('hides the cookie from scripts and expires it with the token', (): void => {
        const expiresAt: Date = new Date('2030-01-01T00:00:00Z');

        expect(buildSessionCookieOptions(expiresAt, true)).toEqual({
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            path: '/',
            expires: expiresAt,
        });
    });

    it('allows plain http outside production', (): void => {
        expect(buildSessionCookieOptions(new Date(), false).secure).toBe(false);
    });
});
