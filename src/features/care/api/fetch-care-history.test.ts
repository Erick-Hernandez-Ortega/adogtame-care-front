import { describe, expect, it } from 'vitest';

import { createApiClient } from '@/shared/api/api-client';
import type { ApiClient } from '@/shared/api/types/api-client.types';

import type { CareHistoryFilters } from '../contracts/care-inputs.contract';
import { fetchCareHistory } from './fetch-care-history';

const NOW: Date = new Date('2026-12-05T12:00:00Z');

async function requestedFilters(filters: CareHistoryFilters): Promise<string> {
    let query: string = '';
    const client: ApiClient = createApiClient({
        baseUrl: 'http://api.test',
        fetchRequest: async (input: RequestInfo | URL): Promise<Response> => {
            const url: URL = new URL(String(input));

            if (url.pathname.endsWith('/activities')) {
                url.searchParams.delete('limit');
                query = url.searchParams.toString();
            }

            return Response.json({ items: [], nextCursor: null });
        },
    });

    await fetchCareHistory(client, { petId: 'a', ...filters }, NOW);

    return query;
}

describe('fetchCareHistory', (): void => {
    it('covers the latest days by default', async (): Promise<void> => {
        await expect(requestedFilters({})).resolves.toBe('from=2026-11-05');
    });

    it('covers the days up to a chosen end', async (): Promise<void> => {
        await expect(requestedFilters({ to: '2026-03-31' })).resolves.toBe(
            'from=2026-03-01&to=2026-03-31',
        );
    });

    it('sends the chosen start and routine', async (): Promise<void> => {
        await expect(requestedFilters({ from: '2025-01-01', routineId: 'r1' })).resolves.toBe(
            'from=2025-01-01&routineId=r1',
        );
    });
});
