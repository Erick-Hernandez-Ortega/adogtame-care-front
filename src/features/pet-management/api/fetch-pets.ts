import { toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetSummary } from '../contracts/pet.contract';
import { petSummarySchema } from '../schemas/pet-summary.schema';

/** Every pet of the account, archived ones included. */
export function fetchPets(client: ApiClient): Promise<ApiResult<PetSummary[]>> {
    return toApiResult(
        (): Promise<PetSummary[]> => fetchAllPages(client, '/pets', petSummarySchema),
    );
}
