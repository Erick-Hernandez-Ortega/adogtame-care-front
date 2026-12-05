import { ApiError } from './api-error';

export interface ApiSuccess<Data> {
    isSuccessful: true;
    data: Data;
}

export interface ApiFailure {
    isSuccessful: false;
    errorCode: string;
}

/** Outcome of a backend operation. Server functions return failures as data. */
export type ApiResult<Data> = ApiSuccess<Data> | ApiFailure;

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
