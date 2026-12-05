import { createServerFn } from '@tanstack/react-start';

import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { routineSaveSchema } from './care-input';
import { buildRoutineRequest } from './care-requests';

export const saveCareRoutine = createServerFn({ method: 'POST' })
    .validator(routineSaveSchema)
    .handler(
        async ({ data }): Promise<ApiResult<null>> =>
            await toApiResult(async (): Promise<null> => {
                await createServerApiClient().request(buildRoutineRequest(data));

                return null;
            }),
    );
