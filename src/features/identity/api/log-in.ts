import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import { startSession } from '@/shared/session/session.server';

import { credentialsSchema } from '../schemas/credentials.schema';
import type { LoginResult } from '../types/auth-result.types';
import { performLogin } from './perform-login';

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
