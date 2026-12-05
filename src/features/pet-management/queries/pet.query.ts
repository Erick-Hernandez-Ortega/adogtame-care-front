import type { ApiResult } from '@/shared/api/types/api-result.types';
import { buildPetKey } from '@/shared/query/build-pet-key';
import type { ApiQuery } from '@/shared/query/types/query.types';

import { getPet } from '../api/get-pet';
import type { PetDetail } from '../contracts/pet.contract';

export function petQuery(petId: string): ApiQuery<PetDetail> {
    return {
        queryKey: buildPetKey(petId, 'profile'),
        queryFn: (): Promise<ApiResult<PetDetail>> => getPet({ data: { petId } }),
    };
}
