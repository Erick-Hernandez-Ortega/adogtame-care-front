import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { recordSaveSchema } from '../schemas/health-input.schema';
import { buildSaveRequest } from './health-requests';
import { sendHealthRequest } from './send-health-request';

export const saveHealthRecord = createServerFn({ method: 'POST' })
    .validator(recordSaveSchema)
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await sendHealthRequest(createServerApiClient(), buildSaveRequest(data)),
    );
