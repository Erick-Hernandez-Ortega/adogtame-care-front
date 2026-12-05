import type { ApiClient, ApiRequest } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';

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
