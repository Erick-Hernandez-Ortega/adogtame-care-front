import { z } from 'zod';

import type { CreatedAccount, LoginResponse } from '../contracts/auth-response.contract';

export const loginResponseSchema: z.ZodType<LoginResponse> = z.object({
    accessToken: z.string().min(1),
});

export const createdAccountSchema: z.ZodType<CreatedAccount> = z.object({ id: z.string().min(1) });
