import type { z } from 'zod';

export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export interface ApiRequest<Output> {
    /** Path starting with `/`. Encode dynamic segments with `encodeURIComponent`. */
    path: string;
    /** Expected shape of the response. Use `z.undefined()` for empty responses. */
    schema: z.ZodType<Output>;
    method?: HttpMethod;
    query?: Record<string, string | number | undefined>;
    body?: unknown;
}

export interface ApiClientOptions {
    baseUrl: string;
    getAccessToken?: () => string | undefined;
    /** Called when the backend rejects the access token that was sent. */
    onUnauthenticated?: () => void;
    fetchRequest?: typeof fetch;
}

export interface ApiClient {
    request<Output>(request: ApiRequest<Output>): Promise<Output>;
}
