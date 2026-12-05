import { readTokenClaims, type TokenClaims } from './read-token-claims';

/** Expiry of the access token, used to size the cookie. */
export function readTokenExpiry(token: string): Date | null {
    const claims: TokenClaims | null = readTokenClaims(token);

    return claims === null ? null : new Date(claims.exp * 1000);
}
