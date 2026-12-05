import { QueryClient } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ApiResult } from '@/shared/api/types/api-result.types';

import { loadQuery } from './load-query';
import type { ApiQuery } from './types/query.types';

function buildQuery(result: ApiResult<number>): ApiQuery<number> {
    return {
        queryKey: ['number'],
        queryFn: vi.fn(async (): Promise<ApiResult<number>> => result),
    };
}

const SUCCESS: ApiResult<number> = { isSuccessful: true, data: 1 };

describe('loadQuery', (): void => {
    beforeEach((): void => {
        vi.useFakeTimers();
    });

    afterEach((): void => {
        vi.useRealTimers();
    });

    it('keeps data longer for a reload than for entering a page', async (): Promise<void> => {
        const client: QueryClient = new QueryClient();
        const query: ApiQuery<number> = buildQuery(SUCCESS);

        await loadQuery(client, query, 'enter');
        vi.advanceTimersByTime(30_000);
        await loadQuery(client, query, 'enter');
        expect(query.queryFn).toHaveBeenCalledTimes(1);

        vi.advanceTimersByTime(90_000);
        await loadQuery(client, query, 'stay');
        expect(query.queryFn).toHaveBeenCalledTimes(1);

        await loadQuery(client, query, 'enter');
        expect(query.queryFn).toHaveBeenCalledTimes(2);
    });

    it('asks again for what a change invalidated', async (): Promise<void> => {
        const client: QueryClient = new QueryClient();
        const query: ApiQuery<number> = buildQuery(SUCCESS);

        await loadQuery(client, query, 'enter');
        await client.invalidateQueries({ queryKey: query.queryKey });
        await loadQuery(client, query, 'stay');

        expect(query.queryFn).toHaveBeenCalledTimes(2);
    });

    it('never keeps a failure', async (): Promise<void> => {
        const client: QueryClient = new QueryClient();
        const query: ApiQuery<number> = buildQuery({ isSuccessful: false, errorCode: 'X' });

        await loadQuery(client, query, 'enter');
        vi.advanceTimersByTime(1);
        await loadQuery(client, query, 'stay');

        expect(query.queryFn).toHaveBeenCalledTimes(2);
    });
});
