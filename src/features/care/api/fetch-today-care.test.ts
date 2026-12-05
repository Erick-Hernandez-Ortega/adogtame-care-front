import { describe, expect, it } from 'vitest';

import { createApiClient } from '@/shared/api/api-client';
import type { ApiClient } from '@/shared/api/types/api-client.types';

import { fetchTodayCare } from './fetch-today-care';

const NOW: Date = new Date('2026-12-05T12:00:00Z');

function buildClient(failures: Record<string, [number, string]>): ApiClient {
    return createApiClient({
        baseUrl: 'http://api.test',
        fetchRequest: async (input: RequestInfo | URL): Promise<Response> => {
            const failure: [number, string] | undefined = Object.entries(failures).find(
                ([petId]): boolean => String(input).includes(`/pets/${petId}/`),
            )?.[1];

            return failure
                ? Response.json({ code: failure[1] }, { status: failure[0] })
                : Response.json({ items: [], nextCursor: null });
        },
    });
}

describe('fetchTodayCare', (): void => {
    it('leaves out a pet that is no longer accessible', async (): Promise<void> => {
        const client: ApiClient = buildClient({ gone: [404, 'PET_NOT_FOUND'] });

        await expect(fetchTodayCare(client, ['gone', 'mine'], NOW)).resolves.toEqual({
            isSuccessful: true,
            data: { hasRoutines: false, pending: [] },
        });
    });

    it('fails instead of showing a partial list', async (): Promise<void> => {
        const client: ApiClient = buildClient({ busy: [429, 'RATE_LIMIT_EXCEEDED'] });

        await expect(fetchTodayCare(client, ['mine', 'busy'], NOW)).resolves.toEqual({
            isSuccessful: false,
            errorCode: 'RATE_LIMIT_EXCEEDED',
        });
    });
});
