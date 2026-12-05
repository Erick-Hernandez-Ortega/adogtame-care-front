import type { ApiResult } from '@/shared/api/types/api-result.types';
import { buildPetKey } from '@/shared/query/build-pet-key';
import type { ApiQuery } from '@/shared/query/types/query.types';

import { getCareHistory } from '../api/get-care-history';
import type { CareHistoryQuery } from '../contracts/care-inputs.contract';
import type { CareHistory } from '../types/care-view.types';

export function careHistoryQuery(query: CareHistoryQuery): ApiQuery<CareHistory> {
    const { petId, ...filters }: CareHistoryQuery = query;

    return {
        queryKey: buildPetKey(petId, 'care', 'history', filters),
        queryFn: (): Promise<ApiResult<CareHistory>> => getCareHistory({ data: query }),
    };
}
