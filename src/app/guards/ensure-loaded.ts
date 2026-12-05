import { notFound, redirect } from '@tanstack/react-router';

import type { ApiResult } from '@/shared/api/types/api-result.types';

/** Handles the failures every protected loader shares. Others are shown by the page. */
export function ensureLoaded<Data>(result: ApiResult<Data>): ApiResult<Data> {
    if (result.isSuccessful) {
        return result;
    }

    // The token expired or was rejected: the server already dropped the cookie.
    if (result.errorCode === 'UNAUTHENTICATED') {
        throw redirect({ to: '/login' });
    }

    if (result.errorCode === 'PET_NOT_FOUND') {
        throw notFound();
    }

    return result;
}
