import type { Query, QueryClient } from '@tanstack/react-query';

import type { ApiResult } from '@/shared/api/types/api-result.types';

import {
    ENTRY_FRESH_MILLISECONDS,
    REVALIDATION_FRESH_MILLISECONDS,
} from './constants/query.constants';
import type { ApiQuery, LoaderCause } from './types/query.types';

/** What a loader needs: from the cache while it is fresh, from the server otherwise. */
export function loadQuery<Data>(
    queryClient: QueryClient,
    query: ApiQuery<Data>,
    cause: LoaderCause,
): Promise<ApiResult<Data>> {
    const freshFor: number =
        cause === 'stay' ? REVALIDATION_FRESH_MILLISECONDS : ENTRY_FRESH_MILLISECONDS;

    return queryClient.fetchQuery<ApiResult<Data>>({
        queryKey: query.queryKey,
        queryFn: query.queryFn,
        // A failure is never worth keeping.
        staleTime: ({ state }: Query<ApiResult<Data>>): number =>
            state.data?.isSuccessful ? freshFor : 0,
    });
}
