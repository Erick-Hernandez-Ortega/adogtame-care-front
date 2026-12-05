import { useRouter } from '@tanstack/react-router';

import { logIn } from '../api/log-in';
import type { LoginResult } from '../api/perform-login';
import type { Credentials } from '../model/credentials';
import { getLoginErrorMessage } from '../model/get-login-error-message';
import { validateLoginCredentials } from '../model/validate-login-credentials';
import { type CredentialsForm, useCredentialsForm } from './use-credentials-form';

export function useLoginForm(returnPath?: string): CredentialsForm {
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
