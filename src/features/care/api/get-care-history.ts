import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { careTargetSchema } from '../schemas/care-input.schema';
import type { CareHistoryEntry } from '../types/care-view.types';
import { fetchCareHistory } from './fetch-care-history';

export const getCareHistory = createServerFn({ method: 'GET' })
    .validator(careTargetSchema)
    .handler(
        async ({ data }): Promise<ApiResult<CareHistoryEntry[]>> =>
            await fetchCareHistory(createServerApiClient(), data.petId, new Date()),
    );
