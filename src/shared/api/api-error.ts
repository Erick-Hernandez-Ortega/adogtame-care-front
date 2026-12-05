import type { ApiErrorDetails } from './types/api-error.types';

export class ApiError extends Error {
    readonly code: string;

    readonly status: number | null;

    readonly retryAfterSeconds: number | null;

    constructor(details: ApiErrorDetails, options?: ErrorOptions) {
        super(details.code, options);
        this.name = 'ApiError';
        this.code = details.code;
        this.status = details.status;
        this.retryAfterSeconds = details.retryAfterSeconds ?? null;
    }
}
