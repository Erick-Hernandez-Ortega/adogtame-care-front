import { ApiError } from '@/shared/api/api-error';

import { createdAccountSchema } from '../schemas/auth-response.schema';
import type {
    LoginResult,
    PerformLoginInput,
    RegistrationResult,
} from '../types/auth-result.types';
import { performLogin } from './perform-login';

/** Creates the account and, since the backend does not do it, logs in with it. */
export async function performRegistration(input: PerformLoginInput): Promise<RegistrationResult> {
    try {
        await input.client.request({
            path: '/accounts',
            method: 'POST',
            body: input.credentials,
            schema: createdAccountSchema,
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
