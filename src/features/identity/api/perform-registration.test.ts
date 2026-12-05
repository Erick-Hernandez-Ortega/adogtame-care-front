import { describe, expect, it, type Mock, vi } from 'vitest';

import { createApiClient } from '@/shared/api/api-client';
import type { ApiClient } from '@/shared/api/types/api-client.types';

import type { RegistrationResult } from '../types/auth-result.types';
import { performRegistration } from './perform-registration';

function buildClient(...responses: Response[]): ApiClient {
    const fetchRequest: Mock<typeof fetch> = vi.fn<typeof fetch>();

    for (const response of responses) {
        fetchRequest.mockResolvedValueOnce(response);
    }

    return createApiClient({ baseUrl: 'http://api.test', fetchRequest });
}

describe('performRegistration', (): void => {
    const credentials: { email: string; password: string } = {
        email: 'ana@example.test',
        password: 'a long password',
    };
    const created: () => Response = (): Response => Response.json({ id: '1' }, { status: 201 });

    it('creates the account and starts a session', async (): Promise<void> => {
        const startSession: Mock<(accessToken: string) => void> = vi.fn();

        const result: RegistrationResult = await performRegistration({
            client: buildClient(created(), Response.json({ accessToken: 'token' })),
            credentials,
            startSession,
        });

        expect(result).toEqual({ isSuccessful: true, hasSession: true });
        expect(startSession).toHaveBeenCalledWith('token');
    });

    it('returns the code when the account cannot be created', async (): Promise<void> => {
        const result: RegistrationResult = await performRegistration({
            client: buildClient(
                Response.json({ code: 'EMAIL_ALREADY_REGISTERED' }, { status: 409 }),
            ),
            credentials,
            startSession: vi.fn(),
        });

        expect(result).toEqual({ isSuccessful: false, errorCode: 'EMAIL_ALREADY_REGISTERED' });
    });

    it('reports a created account without session when login fails', async (): Promise<void> => {
        const result: RegistrationResult = await performRegistration({
            client: buildClient(
                created(),
                Response.json({ code: 'RATE_LIMIT_EXCEEDED' }, { status: 429 }),
            ),
            credentials,
            startSession: vi.fn(),
        });

        expect(result).toEqual({ isSuccessful: true, hasSession: false });
    });
});
