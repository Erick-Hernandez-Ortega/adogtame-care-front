import type { ApiResult } from '@/shared/api/types/api-result.types';
import { buildPetKey } from '@/shared/query/build-pet-key';
import type { ApiQuery } from '@/shared/query/types/query.types';

import { getCareOverview } from '../api/get-care-overview';
import type { RoutineProgress } from '../types/care-view.types';

export function careOverviewQuery(petId: string): ApiQuery<RoutineProgress[]> {
    return {
        queryKey: buildPetKey(petId, 'care', 'overview'),
        queryFn: (): Promise<ApiResult<RoutineProgress[]>> => getCareOverview({ data: { petId } }),
    };
}
