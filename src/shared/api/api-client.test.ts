import { describe, expect, it, type Mock, vi } from 'vitest';
import { z } from 'zod';

import { createApiClient } from './api-client';
import type { ApiClient, ApiClientOptions } from './types/api-client.types';

const petSchema: z.ZodType<{ name: string }> = z.object({ name: z.string() });

function respondWith(body: unknown, init?: ResponseInit): Mock<typeof fetch> {
    return vi.fn<typeof fetch>().mockResolvedValue(Response.json(body, init));
}

function buildClient(
    fetchRequest: typeof fetch,
    options: Partial<ApiClientOptions> = {},
): ApiClient {
    return createApiClient({ baseUrl: 'http://api.test/', fetchRequest, ...options });
}

describe('createApiClient', (): void => {
    it('sends the token, query and body, and returns the parsed response', async (): Promise<void> => {
        const fetchRequest: Mock<typeof fetch> = respondWith({ name: 'Firulais' });
        const client: ApiClient = buildClient(fetchRequest, {
            getAccessToken: (): string => 'token',
        });

        const pet: { name: string } = await client.request({
            path: '/pets',
            method: 'POST',
            query: { limit: 5, cursor: undefined },
            body: { name: 'Firulais' },
            schema: petSchema,
        });

        const [url, init] = fetchRequest.mock.calls[0] ?? [];
        expect(pet).toEqual({ name: 'Firulais' });
        expect(url).toBe('http://api.test/pets?limit=5');
        expect(new Headers(init?.headers).get('authorization')).toBe('Bearer token');
        expect(init?.body).toBe('{"name":"Firulais"}');
    });

    it('exposes the backend code, status and retry delay', async (): Promise<void> => {
        const client: ApiClient = buildClient(
            respondWith(
                { code: 'RATE_LIMIT_EXCEEDED', message: 'Too many requests' },
                { status: 429, headers: { 'retry-after': '30' } },
            ),
        );

        await expect(client.request({ path: '/pets', schema: petSchema })).rejects.toMatchObject({
            code: 'RATE_LIMIT_EXCEEDED',
            status: 429,
            retryAfterSeconds: 30,
        });
    });

    it.each([
        ['UNAUTHENTICATED', 1],
        ['INVALID_CREDENTIALS', 0],
    ])('reports a rejected session for %s: %i time(s)', async (code, calls): Promise<void> => {
        const onUnauthenticated: Mock<() => void> = vi.fn();
        const client: ApiClient = buildClient(respondWith({ code }, { status: 401 }), {
            getAccessToken: (): string => 'token',
            onUnauthenticated,
        });

        await expect(client.request({ path: '/pets', schema: petSchema })).rejects.toThrow(code);
        expect(onUnauthenticated).toHaveBeenCalledTimes(calls);
    });

    it('handles an error without a code', async (): Promise<void> => {
        const client: ApiClient = buildClient(respondWith({ statusCode: 500 }, { status: 500 }));

        await expect(client.request({ path: '/pets', schema: petSchema })).rejects.toMatchObject({
            code: 'UNEXPECTED_ERROR',
            status: 500,
        });
    });

    it('rejects a response with an unexpected shape', async (): Promise<void> => {
        const client: ApiClient = buildClient(respondWith({ title: 'Firulais' }));

        await expect(client.request({ path: '/pets', schema: petSchema })).rejects.toMatchObject({
            code: 'INVALID_RESPONSE',
        });
    });

    it('reports an unreachable backend', async (): Promise<void> => {
        const client: ApiClient = buildClient(
            vi.fn<typeof fetch>().mockRejectedValue(new TypeError('fetch failed')),
        );

        await expect(client.request({ path: '/pets', schema: petSchema })).rejects.toMatchObject({
            code: 'NETWORK_ERROR',
            status: null,
        });
    });

    it('accepts an empty response', async (): Promise<void> => {
        const client: ApiClient = buildClient(
            vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 })),
        );

        await expect(
            client.request({ path: '/pets/1', method: 'DELETE', schema: z.undefined() }),
        ).resolves.toBeUndefined();
    });
});
