import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { recordChangeSchema } from '../schemas/health-input.schema';
import { buildChangeRequest } from './health-requests';
import { sendHealthRequest } from './send-health-request';

export const changeHealthRecord = createServerFn({ method: 'POST' })
    .validator(recordChangeSchema)
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await sendHealthRequest(createServerApiClient(), buildChangeRequest(data)),
    );
