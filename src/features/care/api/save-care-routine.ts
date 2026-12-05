import { createServerFn } from '@tanstack/react-start';

import { toApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { routineSaveSchema } from '../schemas/care-input.schema';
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
