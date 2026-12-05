import { createServerFn } from '@tanstack/react-start';

import { toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { activityLogSchema } from '../schemas/care-input.schema';
import { buildActivityRequest } from './care-requests';

export const logCareActivity = createServerFn({ method: 'POST' })
    .validator(activityLogSchema)
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await toApiResult(async (): Promise<null> => {
                await createServerApiClient().request(buildActivityRequest(data));

                return null;
            }),
    );
