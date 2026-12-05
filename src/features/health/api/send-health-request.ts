import { toApiResult } from '@/shared/api/api-result';
import type { ApiClient, ApiRequest } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

/** Runs a change whose response the page does not need: it loads the list again. */
export function sendHealthRequest(
    client: ApiClient,
    request: ApiRequest<unknown>,
): Promise<ApiResult<null>> {
    return toApiResult(async (): Promise<null> => {
        await client.request(request);

        return null;
    });
}
