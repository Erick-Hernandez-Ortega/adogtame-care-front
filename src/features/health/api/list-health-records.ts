import { createServerFn } from '@tanstack/react-start';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import type { HealthRecord } from '../model/health-record';
import { fetchHealthRecords } from './fetch-health-records';
import { recordTargetSchema } from './health-input';

export const listHealthRecords = createServerFn({ method: 'GET' })
    .validator(recordTargetSchema)
    .handler(
        async ({ data }): Promise<ApiResult<HealthRecord[]>> =>
            await fetchHealthRecords(createServerApiClient(), data),
    );
