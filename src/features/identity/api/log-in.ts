import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import { startSession } from '@/shared/session/session.server';

import { loginCredentialsSchema } from '../model/login-credentials';
import { type LoginResult, performLogin } from './perform-login';

export const logIn = createServerFn({ method: 'POST' })
    .validator(loginCredentialsSchema)
    .handler(
        async ({ data }): Promise<LoginResult> =>
            await performLogin({
                client: createServerApiClient(),
                credentials: data,
                startSession,
            }),
    );
