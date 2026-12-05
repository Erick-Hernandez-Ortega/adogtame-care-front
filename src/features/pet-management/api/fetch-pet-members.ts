import { toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetMemberRecord } from '../contracts/pet-member.contract';
import { toPetMember } from '../mappers/to-pet-member';
import { petMemberRecordSchema } from '../schemas/pet-member.schema';
import type { PetMember } from '../types/pet-member.types';

export function fetchPetMembers(
    client: ApiClient,
    petId: string,
    currentAccountId: string | undefined,
): Promise<ApiResult<PetMember[]>> {
    return toApiResult(async (): Promise<PetMember[]> => {
        const records: PetMemberRecord[] = await fetchAllPages(
            client,
            `/pets/${encodeURIComponent(petId)}/members`,
            petMemberRecordSchema,
        );

        return records.map(
            (record: PetMemberRecord): PetMember => toPetMember(record, currentAccountId),
        );
    });
}
