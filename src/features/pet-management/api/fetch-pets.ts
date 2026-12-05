import type { ApiClient } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';

import { type PetSummary, petSummarySchema } from '../model/pet-summary';

/** Every pet of the account, archived ones included. */
export function fetchPets(client: ApiClient): Promise<ApiResult<PetSummary[]>> {
    return toApiResult(
        (): Promise<PetSummary[]> => fetchAllPages(client, '/pets', petSummarySchema),
    );
}
