import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { careHistoryQuerySchema } from '../schemas/care-input.schema';
import type { CareHistory } from '../types/care-view.types';
import { fetchCareHistory } from './fetch-care-history';

export const getCareHistory = createServerFn({ method: 'GET' })
    .validator(careHistoryQuerySchema)
    .handler(
        async ({ data }): Promise<ApiResult<CareHistory>> =>
            await fetchCareHistory(createServerApiClient(), data, new Date()),
    );
