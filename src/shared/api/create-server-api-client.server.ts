import { ENV } from '@/env';
import { endSession, getAccessToken } from '@/shared/session/session.server';

import { createApiClient } from './api-client';
import type { ApiClient } from './types/api-client.types';

/** Backend client bound to the session of the current request. Server only. */
export function createServerApiClient(): ApiClient {
    return createApiClient({
        baseUrl: ENV.API_URL,
        getAccessToken,
        onUnauthenticated: endSession,
    });
}
