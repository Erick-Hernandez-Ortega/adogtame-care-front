import { z } from 'zod';

import { ApiError, CLIENT_ERROR_CODES } from './api-error';

const errorBodySchema: z.ZodType<{ code: string }> = z.object({ code: z.string() });

function readRetryAfter(response: Response): number | null {
    const header: string | null = response.headers.get('retry-after');
    const seconds: number = Number(header);

    return header !== null && Number.isFinite(seconds) ? seconds : null;
}

/** Turns a non successful response into an `ApiError`. */
export async function readApiError(response: Response): Promise<ApiError> {
    const body: unknown = await response.json().catch((): null => null);
    const result: z.ZodSafeParseResult<{ code: string }> = errorBodySchema.safeParse(body);

    return new ApiError({
        code: result.success ? result.data.code : CLIENT_ERROR_CODES.unexpected,
        status: response.status,
        retryAfterSeconds: readRetryAfter(response),
    });
}
