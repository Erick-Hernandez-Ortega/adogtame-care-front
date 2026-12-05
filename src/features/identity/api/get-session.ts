import { createServerFn } from '@tanstack/react-start';

import { getAccessToken, getCurrentAccountId } from '@/shared/session/session.server';

import type { Session } from '../types/auth-result.types';

/** For the interface only: the backend verifies the token on every request. */
export const getSession = createServerFn({ method: 'GET' }).handler(
    (): Session => ({
        isAuthenticated: getAccessToken() !== undefined,
        accountId: getCurrentAccountId(),
    }),
);
