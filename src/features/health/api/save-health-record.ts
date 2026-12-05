import { createServerFn } from '@tanstack/react-start';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { recordSaveSchema } from './health-input';
import { buildSaveRequest } from './health-requests';
import { sendHealthRequest } from './send-health-request';

export const saveHealthRecord = createServerFn({ method: 'POST' })
    .validator(recordSaveSchema)
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await sendHealthRequest(createServerApiClient(), buildSaveRequest(data)),
    );
