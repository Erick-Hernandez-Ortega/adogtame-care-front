import { type QueryClient, type QueryKey, useQueryClient } from '@tanstack/react-query';
import { useHydrated, useRouter } from '@tanstack/react-router';
import { useState } from 'react';

import { CLIENT_ERROR_CODES } from './constants/api-error.constants';
import { getErrorMessage } from './get-error-message';
import type { ApiAction } from './types/api-action.types';
import type { ApiResult } from './types/api-result.types';

/**
 * State of a change sent to the backend through a server function.
 *
 * `changes` is the start of the keys of the cached queries the change affects.
 * Without it, all of them.
 */
export function useApiAction(
    translate: (code: string) => string = getErrorMessage,
    changes: QueryKey = [],
): ApiAction {
    const router: ReturnType<typeof useRouter> = useRouter();
    const queryClient: QueryClient = useQueryClient();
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

        // Even a failure can mean the cached data is outdated.
        await queryClient.invalidateQueries({ queryKey: changes });

        if (!result.isSuccessful && result.errorCode !== 'UNAUTHENTICATED') {
            setErrorMessage(translate(result.errorCode));
            setIsPending(false);

            return;
        }

        // Cached pages are outdated, or belong to a session that ended.
        router.clearCache();

        if (!result.isSuccessful) {
            queryClient.clear();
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
