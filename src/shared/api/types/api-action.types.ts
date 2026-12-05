import type { ApiResult } from './api-result.types';

export interface ApiAction {
    isPending: boolean;
    /** False until hydrated, so the browser never acts on its own. */
    isReady: boolean;
    errorMessage: string | null;
    /** After `onSuccess`, which may navigate, the page shown is loaded again. */
    run: <Data>(
        operation: () => Promise<ApiResult<Data>>,
        onSuccess?: (data: Data) => unknown,
    ) => Promise<void>;
}
