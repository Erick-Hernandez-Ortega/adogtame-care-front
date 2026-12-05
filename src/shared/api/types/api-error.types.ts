export interface ApiErrorDetails {
    /** Backend error code, or one of `CLIENT_ERROR_CODES`. */
    code: string;
    /** HTTP status, or `null` when no response was received. */
    status: number | null;
    /** Seconds to wait before retrying, when the backend says so. */
    retryAfterSeconds?: number | null;
}
