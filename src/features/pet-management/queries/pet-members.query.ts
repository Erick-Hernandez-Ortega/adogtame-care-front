import type { ApiResult } from '@/shared/api/types/api-result.types';
import { buildPetKey } from '@/shared/query/build-pet-key';
import type { ApiQuery } from '@/shared/query/types/query.types';

import { listPetMembers } from '../api/list-pet-members';
import type { PetMember } from '../types/pet-member.types';

export function petMembersQuery(petId: string): ApiQuery<PetMember[]> {
    return {
        queryKey: buildPetKey(petId, 'members'),
        queryFn: (): Promise<ApiResult<PetMember[]>> => listPetMembers({ data: { petId } }),
    };
}
