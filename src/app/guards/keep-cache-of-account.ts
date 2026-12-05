import type { QueryClient, QueryKey } from '@tanstack/react-query';

const OWNER_KEY: QueryKey = ['cache-owner'];

/**
 * Empties the cache when the session is of another account than the one it was
 * filled for, as after logging in with a second account in another tab.
 */
export function keepCacheOfAccount(queryClient: QueryClient, accountId: string | undefined): void {
    const owner: string = accountId ?? '';

    if (queryClient.getQueryData(OWNER_KEY) !== owner) {
        queryClient.removeQueries();
        queryClient.setQueryData(OWNER_KEY, owner);
    }
}
