/** Codes produced by the frontend, for failures the backend cannot describe. */
export const CLIENT_ERROR_CODES = {
    network: 'NETWORK_ERROR',
    invalidResponse: 'INVALID_RESPONSE',
    unexpected: 'UNEXPECTED_ERROR',
} as const;

export interface ApiErrorDetails {
    /** Backend error code, or one of `CLIENT_ERROR_CODES`. */
    code: string;
    /** HTTP status, or `null` when no response was received. */
    status: number | null;
    /** Seconds to wait before retrying, when the backend says so. */
    retryAfterSeconds?: number | null;
}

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
