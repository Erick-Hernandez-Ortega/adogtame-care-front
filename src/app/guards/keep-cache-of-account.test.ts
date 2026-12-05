import { QueryClient } from '@tanstack/react-query';
import { describe, expect, it } from 'vitest';

import { keepCacheOfAccount } from './keep-cache-of-account';

describe('keepCacheOfAccount', (): void => {
    it('keeps data of the same account and drops it for another', (): void => {
        const client: QueryClient = new QueryClient();

        keepCacheOfAccount(client, 'one');
        client.setQueryData(['pets'], ['mine']);
        keepCacheOfAccount(client, 'one');
        expect(client.getQueryData(['pets'])).toEqual(['mine']);

        keepCacheOfAccount(client, 'two');
        expect(client.getQueryData(['pets'])).toBeUndefined();
    });
});
