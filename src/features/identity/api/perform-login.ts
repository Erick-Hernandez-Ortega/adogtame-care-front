import { ApiError } from '@/shared/api/api-error';

import type { LoginResponse } from '../contracts/auth-response.contract';
import { loginResponseSchema } from '../schemas/auth-response.schema';
import type { LoginResult, PerformLoginInput } from '../types/auth-result.types';

/** Exchanges credentials for a session. Backend failures are returned as data. */
export async function performLogin(input: PerformLoginInput): Promise<LoginResult> {
    try {
        const { accessToken }: LoginResponse = await input.client.request({
            path: '/auth/login',
            method: 'POST',
            body: input.credentials,
            schema: loginResponseSchema,
        });

        input.startSession(accessToken);

        return { isSuccessful: true };
    } catch (error: unknown) {
        if (error instanceof ApiError) {
            return { isSuccessful: false, errorCode: error.code };
        }

        throw error;
    }
}
