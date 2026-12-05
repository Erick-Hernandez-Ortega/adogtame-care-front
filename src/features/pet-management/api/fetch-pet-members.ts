import type { ApiClient } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';

import { type PetMember, type PetMemberRecord, petMemberRecordSchema } from '../model/pet-member';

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
            ({ accountId, ...member }: PetMemberRecord): PetMember => ({
                ...member,
                isCurrentAccount: accountId === currentAccountId,
            }),
        );
    });
}
