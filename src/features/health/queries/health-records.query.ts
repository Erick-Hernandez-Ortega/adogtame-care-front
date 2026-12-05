import type { ApiResult } from '@/shared/api/types/api-result.types';
import { buildPetKey } from '@/shared/query/build-pet-key';
import type { ApiQuery } from '@/shared/query/types/query.types';

import { listHealthRecords } from '../api/list-health-records';
import type { RecordTarget } from '../contracts/health-inputs.contract';
import type { HealthRecord } from '../contracts/health-record.contract';

export function healthRecordsQuery({ petId, kind }: RecordTarget): ApiQuery<HealthRecord[]> {
    return {
        queryKey: buildPetKey(petId, 'health', kind),
        queryFn: (): Promise<ApiResult<HealthRecord[]>> =>
            listHealthRecords({ data: { petId, kind } }),
    };
}
