import { createServerFn } from '@tanstack/react-start';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { recordChangeSchema } from './health-input';
import { buildChangeRequest } from './health-requests';
import { sendHealthRequest } from './send-health-request';

export const changeHealthRecord = createServerFn({ method: 'POST' })
    .validator(recordChangeSchema)
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await sendHealthRequest(createServerApiClient(), buildChangeRequest(data)),
    );
