export const SESSION_COOKIE_NAME: string = 'adogtame_session';

export interface SessionCookieOptions {
    httpOnly: boolean;
    secure: boolean;
    sameSite: 'lax';
    path: string;
    expires: Date;
}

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
