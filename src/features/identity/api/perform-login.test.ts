import { describe, expect, it, type Mock, vi } from 'vitest';

import { createApiClient } from '@/shared/api/api-client';
import type { ApiClient } from '@/shared/api/types/api-client.types';

import type { LoginResult } from '../types/auth-result.types';
import { performLogin } from './perform-login';

function buildClient(response: Response): ApiClient {
    return createApiClient({
        baseUrl: 'http://api.test',
        fetchRequest: vi.fn<typeof fetch>().mockResolvedValue(response),
    });
}

describe('performLogin', (): void => {
    const credentials: { email: string; password: string } = {
        email: 'ana@example.test',
        password: 'a long password',
    };

    it('starts a session with the received token', async (): Promise<void> => {
        const startSession: Mock<(accessToken: string) => void> = vi.fn();

        const result: LoginResult = await performLogin({
            client: buildClient(Response.json({ accessToken: 'token' })),
            credentials,
            startSession,
        });

        expect(result).toEqual({ isSuccessful: true });
        expect(startSession).toHaveBeenCalledWith('token');
    });

    it('returns the backend code and starts no session', async (): Promise<void> => {
        const startSession: Mock<(accessToken: string) => void> = vi.fn();

        const result: LoginResult = await performLogin({
            client: buildClient(Response.json({ code: 'INVALID_CREDENTIALS' }, { status: 401 })),
            credentials,
            startSession,
        });

        expect(result).toEqual({ isSuccessful: false, errorCode: 'INVALID_CREDENTIALS' });
        expect(startSession).not.toHaveBeenCalled();
    });
});
