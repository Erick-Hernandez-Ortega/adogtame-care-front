import type { ApiResult } from '@/shared/api/types/api-result.types';
import { buildPetKey } from '@/shared/query/build-pet-key';
import type { ApiQuery } from '@/shared/query/types/query.types';

import { getCareReport } from '../api/get-care-report';
import type { CareReportQuery } from '../contracts/care-inputs.contract';
import type { RoutineReport } from '../types/care-report.types';

export function careReportQuery(query: CareReportQuery): ApiQuery<RoutineReport[]> {
    return {
        queryKey: buildPetKey(query.petId, 'care', 'report', query.from, query.to),
        queryFn: (): Promise<ApiResult<RoutineReport[]>> => getCareReport({ data: query }),
    };
}
