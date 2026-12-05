import type { z } from 'zod';

import { ApiError } from './api-error';
import { CLIENT_ERROR_CODES } from './constants/api-error.constants';
import { readApiError } from './read-api-error';
import type { ApiClient, ApiClientOptions, ApiRequest } from './types/api-client.types';

const REQUEST_TIMEOUT_MILLISECONDS: number = 10_000;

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
