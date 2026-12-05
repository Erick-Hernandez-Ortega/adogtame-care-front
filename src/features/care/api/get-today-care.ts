import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { todayCareSchema } from '../schemas/care-input.schema';
import type { TodayCare } from '../types/care-view.types';
import { fetchTodayCare } from './fetch-today-care';

export const getTodayCare = createServerFn({ method: 'GET' })
    .validator(todayCareSchema)
    .handler(
        async ({ data }): Promise<ApiResult<TodayCare>> =>
            await fetchTodayCare(createServerApiClient(), data.petIds, new Date()),
    );
