import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { careTargetSchema } from '../schemas/care-input.schema';
import type { RoutineProgress } from '../types/care-view.types';
import { fetchCareOverview } from './fetch-care-overview';

export const getCareOverview = createServerFn({ method: 'GET' })
    .validator(careTargetSchema)
    .handler(
        async ({ data }): Promise<ApiResult<RoutineProgress[]>> =>
            await fetchCareOverview(createServerApiClient(), data.petId, new Date()),
    );
