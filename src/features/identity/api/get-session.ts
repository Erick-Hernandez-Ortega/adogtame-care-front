import { createServerFn } from '@tanstack/react-start';

import { getAccessToken } from '@/shared/session/session.server';

export interface Session {
    isAuthenticated: boolean;
}

/** For the interface only: the backend verifies the token on every request. */
export const getSession = createServerFn({ method: 'GET' }).handler(
    (): Session => ({ isAuthenticated: getAccessToken() !== undefined }),
);
