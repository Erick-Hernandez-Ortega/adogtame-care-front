import { z } from 'zod';

import type { ApiClient } from '@/shared/api/api-client';
import { ApiError } from '@/shared/api/api-error';

import type { LoginCredentials } from '../model/login-credentials';

export interface LoginSuccess {
    isSuccessful: true;
}

export interface LoginFailure {
    isSuccessful: false;
    errorCode: string;
}

export type LoginResult = LoginSuccess | LoginFailure;

export interface PerformLoginInput {
    client: ApiClient;
    credentials: LoginCredentials;
    startSession: (accessToken: string) => void;
}

const loginResponseSchema: z.ZodType<{ accessToken: string }> = z.object({
    accessToken: z.string().min(1),
});

/** Exchanges credentials for a session. Backend failures are returned as data. */
export async function performLogin(input: PerformLoginInput): Promise<LoginResult> {
    try {
        const { accessToken }: { accessToken: string } = await input.client.request({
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
