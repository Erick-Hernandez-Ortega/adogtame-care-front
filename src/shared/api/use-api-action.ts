import { useHydrated, useRouter } from '@tanstack/react-router';
import { useState } from 'react';

import { CLIENT_ERROR_CODES } from './api-error';
import type { ApiResult } from './api-result';
import { getErrorMessage } from './get-error-message';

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

/** State of a change sent to the backend through a server function. */
export function useApiAction(translate: (code: string) => string = getErrorMessage): ApiAction {
    const router: ReturnType<typeof useRouter> = useRouter();
    const isReady: boolean = useHydrated();
    const [isPending, setIsPending] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    async function run<Data>(
        operation: () => Promise<ApiResult<Data>>,
        onSuccess?: (data: Data) => unknown,
    ): Promise<void> {
        setIsPending(true);
        setErrorMessage(null);

        const result: ApiResult<Data> = await operation().catch(
            (): ApiResult<Data> => ({ isSuccessful: false, errorCode: CLIENT_ERROR_CODES.network }),
        );

        if (!result.isSuccessful && result.errorCode !== 'UNAUTHENTICATED') {
            setErrorMessage(translate(result.errorCode));
            setIsPending(false);

            return;
        }

        // Cached pages are outdated, or belong to a session that ended.
        router.clearCache();

        if (!result.isSuccessful) {
            await router.navigate({ to: '/login' });

            return;
        }

        await onSuccess?.(result.data);
        // Loaders of routes that stay mounted, such as a parent, still hold the old data.
        await router.invalidate();
        setIsPending(false);
    }

    return { isPending, isReady, errorMessage, run };
}
