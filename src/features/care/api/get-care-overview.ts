import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import type { RoutineProgress } from '../model/routine-progress';
import { fetchCareOverview } from './fetch-care-overview';

export const getCareOverview = createServerFn({ method: 'GET' })
    .validator(z.strictObject({ petId: z.guid() }))
    .handler(
        async ({ data }): Promise<ApiResult<RoutineProgress[]>> =>
            await fetchCareOverview(createServerApiClient(), data.petId, new Date()),
    );
