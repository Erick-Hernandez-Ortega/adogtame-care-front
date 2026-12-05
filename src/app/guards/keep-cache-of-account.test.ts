import type { QueryClient } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createQueryClient } from '@/app/query/create-query-client';

import { keepCacheOfAccount } from './keep-cache-of-account';

describe('keepCacheOfAccount', (): void => {
    beforeEach((): void => {
        vi.useFakeTimers();
    });

    afterEach((): void => {
        vi.useRealTimers();
    });

    it('keeps data of the same account and drops it for another', (): void => {
        const client: QueryClient = createQueryClient();

        keepCacheOfAccount(client, 'one');
        client.setQueryData(['pets'], ['mine']);
        keepCacheOfAccount(client, 'one');
        expect(client.getQueryData(['pets'])).toEqual(['mine']);

        keepCacheOfAccount(client, 'two');
        expect(client.getQueryData(['pets'])).toBeUndefined();
    });

    it('remembers the account longer than the data lasts', (): void => {
        const client: QueryClient = createQueryClient();

        keepCacheOfAccount(client, 'one');
        vi.advanceTimersByTime(3_600_000);
        client.setQueryData(['pets'], ['mine']);
        keepCacheOfAccount(client, 'one');

        expect(client.getQueryData(['pets'])).toEqual(['mine']);
    });
});
