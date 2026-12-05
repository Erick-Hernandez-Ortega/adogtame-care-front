import { useRouter } from '@tanstack/react-router';
import { useState } from 'react';

import type { RegistrationResult } from '../api/perform-registration';
import { registerAccount } from '../api/register-account';
import type { Credentials } from '../model/credentials';
import { getRegistrationErrorMessage } from '../model/get-registration-error-message';
import { validateRegistration } from '../model/validate-registration';
import { type CredentialsForm, useCredentialsForm } from './use-credentials-form';

export interface RegistrationForm extends CredentialsForm {
    /** The account exists but has no session: the user has to log in. */
    isAwaitingLogin: boolean;
}

export function useRegistrationForm(returnPath?: string): RegistrationForm {
    const router: ReturnType<typeof useRouter> = useRouter();
    const [isAwaitingLogin, setIsAwaitingLogin] = useState<boolean>(false);
    const form: CredentialsForm = useCredentialsForm({
        validate: validateRegistration,
        getErrorMessage: getRegistrationErrorMessage,
        send: async (credentials: Credentials): Promise<string | null> => {
            const result: RegistrationResult = await registerAccount({ data: credentials });

            if (!result.isSuccessful) {
                return result.errorCode;
            }

            if (result.hasSession) {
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
