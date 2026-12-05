import type { TokenClaims } from './contracts/token-claims.contract';
import { tokenClaimsSchema } from './schemas/token-claims.schema';

/**
 * Reads a JWT without verifying it. Only for presentation and cookie sizing: the
 * backend verifies the token on every request.
 */
export function readTokenClaims(token: string): TokenClaims | null {
    const payload: string | undefined = token.split('.')[1];

    if (payload === undefined) {
        return null;
    }

    try {
        const json: string = atob(payload.replaceAll('-', '+').replaceAll('_', '/'));

        return tokenClaimsSchema.parse(JSON.parse(json));
    } catch {
        return null;
    }
}
