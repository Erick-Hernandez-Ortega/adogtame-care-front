import { z } from 'zod';

export interface TokenClaims {
    exp: number;
    sub?: string | undefined;
}

const claimsSchema: z.ZodType<TokenClaims> = z.object({
    exp: z.number().int().positive(),
    sub: z.string().min(1).optional(),
});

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

        return claimsSchema.parse(JSON.parse(json));
    } catch {
        return null;
    }
}
