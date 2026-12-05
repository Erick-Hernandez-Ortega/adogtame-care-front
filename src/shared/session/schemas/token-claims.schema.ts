import { z } from 'zod';

import type { TokenClaims } from '../contracts/token-claims.contract';

export const tokenClaimsSchema: z.ZodType<TokenClaims> = z.object({
    exp: z.number().int().positive(),
    sub: z.string().min(1).optional(),
});
