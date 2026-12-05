import type { QueryClient } from '@tanstack/react-query';

import { CACHE_OWNER_KEY } from '@/app/query/constants/cache.constants';

/**
 * Empties the cache when the session is of another account than the one it was
 * filled for, as after logging in with a second account in another tab.
 */
export function keepCacheOfAccount(queryClient: QueryClient, accountId: string | undefined): void {
    const owner: string = accountId ?? '';

    if (queryClient.getQueryData(CACHE_OWNER_KEY) !== owner) {
        queryClient.removeQueries();
        queryClient.setQueryData(CACHE_OWNER_KEY, owner);
    }
}
