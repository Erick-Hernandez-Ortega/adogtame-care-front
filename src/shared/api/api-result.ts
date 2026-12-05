import { ApiError } from './api-error';
import type { ApiResult } from './types/api-result.types';

export async function toApiResult<Data>(operation: () => Promise<Data>): Promise<ApiResult<Data>> {
    try {
        return { isSuccessful: true, data: await operation() };
    } catch (error: unknown) {
        if (error instanceof ApiError) {
            return { isSuccessful: false, errorCode: error.code };
        }

        throw error;
    }
}
