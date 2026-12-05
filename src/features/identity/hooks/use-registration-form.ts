import { type QueryClient, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { useState } from 'react';

import { registerAccount } from '../api/register-account';
import type { Credentials } from '../contracts/credentials.contract';
import { getRegistrationErrorMessage } from '../messages/get-registration-error-message';
import type { RegistrationResult } from '../types/auth-result.types';
import type { CredentialsFormState, RegistrationFormState } from '../types/credentials-form.types';
import { validateRegistration } from '../validations/validate-registration';
import { useCredentialsForm } from './use-credentials-form';

export function useRegistrationForm(returnPath?: string): RegistrationFormState {
    const router: ReturnType<typeof useRouter> = useRouter();
    const queryClient: QueryClient = useQueryClient();
    const [isAwaitingLogin, setIsAwaitingLogin] = useState<boolean>(false);
    const form: CredentialsFormState = useCredentialsForm({
        validate: validateRegistration,
        getErrorMessage: getRegistrationErrorMessage,
        send: async (credentials: Credentials): Promise<string | null> => {
            const result: RegistrationResult = await registerAccount({ data: credentials });

            if (!result.isSuccessful) {
                return result.errorCode;
            }

            if (result.hasSession) {
                queryClient.clear();
                router.clearCache();
                await router.navigate({ to: returnPath ?? '/dashboard', replace: true });
            } else {
                setIsAwaitingLogin(true);
            }

            return null;
        },
    });

    return { ...form, isAwaitingLogin };
}
