import { z } from 'zod';

import { toApiResult } from '@/shared/api/api-result';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetChange } from '../types/pet-change.types';

/** Runs an operation the backend answers without content. */
export function changePet(client: ApiClient, change: PetChange): Promise<ApiResult<null>> {
    return toApiResult(async (): Promise<null> => {
        await client.request({ ...change, schema: z.undefined() });

        return null;
    });
}
