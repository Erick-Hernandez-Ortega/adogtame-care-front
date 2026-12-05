import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { HealthRecord } from '../contracts/health-record.contract';
import { recordTargetSchema } from '../schemas/health-input.schema';
import { fetchHealthRecords } from './fetch-health-records';

export const listHealthRecords = createServerFn({ method: 'GET' })
    .validator(recordTargetSchema)
    .handler(
        async ({ data }): Promise<ApiResult<HealthRecord[]>> =>
            await fetchHealthRecords(createServerApiClient(), data),
    );
