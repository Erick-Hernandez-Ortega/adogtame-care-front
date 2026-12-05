import { QueryClient } from '@tanstack/react-query';

import { CACHE_OWNER_KEY } from './constants/cache.constants';

export function createQueryClient(): QueryClient {
    const queryClient: QueryClient = new QueryClient();

    // The note must not expire before the data it protects.
    queryClient.setQueryDefaults(CACHE_OWNER_KEY, { gcTime: Number.POSITIVE_INFINITY });

    return queryClient;
}
