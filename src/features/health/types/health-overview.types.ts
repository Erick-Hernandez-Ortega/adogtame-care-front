import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';

import type { HealthRecord } from '../contracts/health-record.contract';
import type { HealthKindId } from './record-kind.types';

/** One kind of record of every active pet. */
export interface HealthOverview {
    kind: HealthKindId;
    groups: ApiResult<PetGroup<HealthRecord[]>[]>;
    /** UTC date, fixed when loading so server and browser agree. */
    today: string;
}
