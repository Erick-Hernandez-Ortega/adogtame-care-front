import { deleteCookie, getCookie, setCookie } from '@tanstack/react-start/server';

import { ENV } from '@/env';
import { ApiError } from '@/shared/api/api-error';
import { CLIENT_ERROR_CODES } from '@/shared/api/constants/api-error.constants';

import { buildSessionCookieOptions } from './build-session-cookie-options';
import { SESSION_COOKIE_NAME } from './constants/session.constants';
import { readTokenClaims } from './read-token-claims';
import { readTokenExpiry } from './read-token-expiry';

/** Stores the access token in an `HttpOnly` cookie that expires with it. */
export function startSession(accessToken: string): void {
    const expiresAt: Date | null = readTokenExpiry(accessToken);

    if (expiresAt === null || expiresAt.getTime() <= Date.now()) {
        throw new ApiError({ code: CLIENT_ERROR_CODES.invalidResponse, status: null });
    }

    setCookie(
        SESSION_COOKIE_NAME,
        accessToken,
        buildSessionCookieOptions(expiresAt, ENV.NODE_ENV === 'production'),
    );
}

export function getAccessToken(): string | undefined {
    return getCookie(SESSION_COOKIE_NAME);
}

/** Account of the session, to tell the user apart in lists. Never used to authorize. */
export function getCurrentAccountId(): string | undefined {
    const token: string | undefined = getAccessToken();

    return token === undefined ? undefined : readTokenClaims(token)?.sub;
}

export function endSession(): void {
    deleteCookie(SESSION_COOKIE_NAME, { path: '/' });
}
