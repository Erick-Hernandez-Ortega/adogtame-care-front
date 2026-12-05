import type { QueryKey } from '@tanstack/react-query';

import type { ApiResult } from '@/shared/api/types/api-result.types';

export interface ApiQuery<Data> {
    queryKey: QueryKey;
    queryFn: () => Promise<ApiResult<Data>>;
}
