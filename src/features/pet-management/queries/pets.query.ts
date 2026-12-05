import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { ApiQuery } from '@/shared/query/types/query.types';

import { listPets } from '../api/list-pets';
import type { PetSummary } from '../contracts/pet.contract';

export function petsQuery(): ApiQuery<PetSummary[]> {
    return { queryKey: ['pets'], queryFn: (): Promise<ApiResult<PetSummary[]>> => listPets() };
}
