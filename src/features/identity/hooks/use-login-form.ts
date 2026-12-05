import { useRouter } from '@tanstack/react-router';

import { logIn } from '../api/log-in';
import type { Credentials } from '../contracts/credentials.contract';
import { getLoginErrorMessage } from '../messages/get-login-error-message';
import type { LoginResult } from '../types/auth-result.types';
import type { CredentialsFormState } from '../types/credentials-form.types';
import { validateLoginCredentials } from '../validations/validate-login-credentials';
import { useCredentialsForm } from './use-credentials-form';

export function useLoginForm(returnPath?: string): CredentialsFormState {
    const router: ReturnType<typeof useRouter> = useRouter();

    return useCredentialsForm({
        validate: validateLoginCredentials,
        getErrorMessage: getLoginErrorMessage,
        send: async (credentials: Credentials): Promise<string | null> => {
            const result: LoginResult = await logIn({ data: credentials });

            if (!result.isSuccessful) {
                return result.errorCode;
            }

            // Nothing cached for a previous session may be shown to this one.
            router.clearCache();
            await router.navigate({ to: returnPath ?? '/dashboard', replace: true });

            return null;
        },
    });
}
