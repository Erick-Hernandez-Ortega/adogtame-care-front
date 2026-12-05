import { z } from 'zod';

import type { ApiClient, HttpMethod } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';

export interface PetChange {
    path: string;
    method: HttpMethod;
}

/** Runs an operation the backend answers without content. */
export function changePet(client: ApiClient, change: PetChange): Promise<ApiResult<null>> {
    return toApiResult(async (): Promise<null> => {
        await client.request({ ...change, schema: z.undefined() });

        return null;
    });
}
