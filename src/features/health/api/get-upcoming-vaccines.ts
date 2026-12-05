import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';

import { upcomingVaccinesSchema } from '../schemas/health-input.schema';
import type { UpcomingVaccine } from '../types/upcoming-vaccine.types';
import { fetchUpcomingVaccines } from './fetch-upcoming-vaccines';

export const getUpcomingVaccines = createServerFn({ method: 'GET' })
    .validator(upcomingVaccinesSchema)
    .handler(
        async ({ data }): Promise<ApiResult<UpcomingVaccine[]>> =>
            await fetchUpcomingVaccines(createServerApiClient(), data.petIds, getCurrentUtcDate()),
    );
