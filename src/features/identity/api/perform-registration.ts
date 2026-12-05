import { z } from 'zod';

import { ApiError } from '@/shared/api/api-error';

import { type LoginResult, type PerformLoginInput, performLogin } from './perform-login';

export interface RegistrationSuccess {
    isSuccessful: true;
    /** False when the account was created but logging in afterwards failed. */
    hasSession: boolean;
}

export interface RegistrationFailure {
    isSuccessful: false;
    errorCode: string;
}

export type RegistrationResult = RegistrationSuccess | RegistrationFailure;

const accountSchema: z.ZodType<{ id: string }> = z.object({ id: z.string().min(1) });

/** Creates the account and, since the backend does not do it, logs in with it. */
export async function performRegistration(input: PerformLoginInput): Promise<RegistrationResult> {
    try {
        await input.client.request({
            path: '/accounts',
            method: 'POST',
            body: input.credentials,
            schema: accountSchema,
        });
    } catch (error: unknown) {
        if (error instanceof ApiError) {
            return { isSuccessful: false, errorCode: error.code };
        }

        throw error;
    }

    const login: LoginResult = await performLogin(input);

    return { isSuccessful: true, hasSession: login.isSuccessful };
}
