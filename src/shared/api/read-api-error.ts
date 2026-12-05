import type { z } from 'zod';

import { ApiError } from './api-error';
import { CLIENT_ERROR_CODES } from './constants/api-error.constants';
import type { ApiErrorBody } from './contracts/api-error-body.contract';
import { apiErrorBodySchema } from './schemas/api-error-body.schema';

function readRetryAfter(response: Response): number | null {
    const header: string | null = response.headers.get('retry-after');
    const seconds: number = Number(header);

    return header !== null && Number.isFinite(seconds) ? seconds : null;
}

/** Turns a non successful response into an `ApiError`. */
export async function readApiError(response: Response): Promise<ApiError> {
    const body: unknown = await response.json().catch((): null => null);
    const result: z.ZodSafeParseResult<ApiErrorBody> = apiErrorBodySchema.safeParse(body);

    return new ApiError({
        code: result.success ? result.data.code : CLIENT_ERROR_CODES.unexpected,
        status: response.status,
        retryAfterSeconds: readRetryAfter(response),
    });
}
