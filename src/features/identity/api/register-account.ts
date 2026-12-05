import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import { startSession } from '@/shared/session/session.server';

import { credentialsSchema } from '../model/credentials';
import { performRegistration, type RegistrationResult } from './perform-registration';

export const registerAccount = createServerFn({ method: 'POST' })
    .validator(credentialsSchema)
    .handler(
        async ({ data }): Promise<RegistrationResult> =>
            await performRegistration({
                client: createServerApiClient(),
                credentials: data,
                startSession,
            }),
    );
