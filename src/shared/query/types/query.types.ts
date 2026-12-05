import type { QueryKey } from '@tanstack/react-query';

import type { ApiResult } from '@/shared/api/types/api-result.types';

export interface ApiQuery<Data> {
    queryKey: QueryKey;
    queryFn: () => Promise<ApiResult<Data>>;
}

/** Why the router runs a loader. `stay` is a reload of what is already shown. */
export type LoaderCause = 'preload' | 'enter' | 'stay';
