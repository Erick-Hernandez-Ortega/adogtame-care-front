import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import { careReportQuerySchema } from '../schemas/care-input.schema';
import type { RoutineReport } from '../types/care-report.types';
import { fetchCareReport } from './fetch-care-report';

export const getCareReport = createServerFn({ method: 'GET' })
    .validator(careReportQuerySchema)
    .handler(
        async ({ data }): Promise<ApiResult<RoutineReport[]>> =>
            await fetchCareReport(createServerApiClient(), data),
    );
