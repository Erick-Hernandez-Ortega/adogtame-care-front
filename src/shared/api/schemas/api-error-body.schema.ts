import { z } from 'zod';

import type { ApiErrorBody } from '../contracts/api-error-body.contract';

export const apiErrorBodySchema: z.ZodType<ApiErrorBody> = z.object({ code: z.string() });
