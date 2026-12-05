import type { SessionCookieOptions } from './types/session-cookie.types';

export function buildSessionCookieOptions(
    expiresAt: Date,
    isProduction: boolean,
): SessionCookieOptions {
    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: 'lax',
        path: '/',
        expires: expiresAt,
    };
}
