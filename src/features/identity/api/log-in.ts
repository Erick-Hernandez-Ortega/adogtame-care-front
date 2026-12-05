import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import { startSession } from '@/shared/session/session.server';

import { credentialsSchema } from '../model/credentials';
import { type LoginResult, performLogin } from './perform-login';

export const logIn = createServerFn({ method: 'POST' })
    .validator(credentialsSchema)
    .handler(
        async ({ data }): Promise<LoginResult> =>
            await performLogin({
                client: createServerApiClient(),
                credentials: data,
                startSession,
            }),
    );
