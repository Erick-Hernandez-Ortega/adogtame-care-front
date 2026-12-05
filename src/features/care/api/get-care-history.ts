import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import type { CareHistoryEntry } from '../model/care-activity';
import { fetchCareHistory } from './fetch-care-history';

export const getCareHistory = createServerFn({ method: 'GET' })
    .validator(z.strictObject({ petId: z.guid() }))
    .handler(
        async ({ data }): Promise<ApiResult<CareHistoryEntry[]>> =>
            await fetchCareHistory(createServerApiClient(), data.petId, new Date()),
    );
