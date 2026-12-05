import { z } from 'zod';

const payloadSchema: z.ZodType<{ exp: number }> = z.object({ exp: z.number().int().positive() });

/**
 * Reads the expiry of a JWT without verifying it. Only used to size the cookie:
 * the backend verifies the token on every request.
 */
export function readTokenExpiry(token: string): Date | null {
    const payload: string | undefined = token.split('.')[1];

    if (payload === undefined) {
        return null;
    }

    try {
        const json: string = atob(payload.replaceAll('-', '+').replaceAll('_', '/'));
        const claims: { exp: number } = payloadSchema.parse(JSON.parse(json));

        return new Date(claims.exp * 1000);
    } catch {
        return null;
    }
}
