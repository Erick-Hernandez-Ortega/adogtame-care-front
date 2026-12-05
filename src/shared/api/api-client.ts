import type { z } from 'zod';

import { ApiError, CLIENT_ERROR_CODES } from './api-error';
import { readApiError } from './read-api-error';

const REQUEST_TIMEOUT_MILLISECONDS: number = 10_000;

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

function buildUrl(baseUrl: string, request: ApiRequest<unknown>): string {
    const url: URL = new URL(`${baseUrl.replace(/\/+$/, '')}${request.path}`);

    for (const [name, value] of Object.entries(request.query ?? {})) {
        if (value !== undefined) {
            url.searchParams.set(name, String(value));
        }
    }

    return url.toString();
}

function buildInit(request: ApiRequest<unknown>, accessToken: string | undefined): RequestInit {
    const headers: Headers = new Headers({ accept: 'application/json' });
    const init: RequestInit = {
        method: request.method ?? 'GET',
        headers,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MILLISECONDS),
    };

    if (accessToken !== undefined) {
        headers.set('authorization', `Bearer ${accessToken}`);
    }

    if (request.body !== undefined) {
        headers.set('content-type', 'application/json');
        init.body = JSON.stringify(request.body);
    }

    return init;
}

async function readBody<Output>(response: Response, schema: z.ZodType<Output>): Promise<Output> {
    try {
        const body: unknown = response.status === 204 ? undefined : await response.json();

        return schema.parse(body);
    } catch (error: unknown) {
        throw new ApiError(
            { code: CLIENT_ERROR_CODES.invalidResponse, status: response.status },
            { cause: error },
        );
    }
}

/** HTTP client for the backend. Plain TypeScript: it knows nothing about the framework. */
export function createApiClient(options: ApiClientOptions): ApiClient {
    const fetchRequest: typeof fetch = options.fetchRequest ?? fetch;

    return {
        async request<Output>(request: ApiRequest<Output>): Promise<Output> {
            const accessToken: string | undefined = options.getAccessToken?.();
            let response: Response;

            try {
                response = await fetchRequest(
                    buildUrl(options.baseUrl, request),
                    buildInit(request, accessToken),
                );
            } catch (error: unknown) {
                throw new ApiError(
                    { code: CLIENT_ERROR_CODES.network, status: null },
                    { cause: error },
                );
            }

            if (!response.ok) {
                const apiError: ApiError = await readApiError(response);

                if (accessToken !== undefined && apiError.code === 'UNAUTHENTICATED') {
                    options.onUnauthenticated?.();
                }

                throw apiError;
            }

            return await readBody(response, request.schema);
        },
    };
}
