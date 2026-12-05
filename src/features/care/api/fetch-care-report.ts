import { toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { CareReportQuery } from '../contracts/care-inputs.contract';
import type { RoutineReportSummary } from '../contracts/care-report.contract';
import type { CareRoutine } from '../contracts/care-routine.contract';
import { buildCareReport } from '../mappers/build-care-report';
import { routineReportSummarySchema } from '../schemas/care-report.schema';
import { careRoutineSchema } from '../schemas/care-routine.schema';
import type { RoutineReport } from '../types/care-report.types';
import { buildCarePath } from './build-care-path';

/** What every routine of a pet expected and got over a period. */
export function fetchCareReport(
    client: ApiClient,
    { petId, from, to }: CareReportQuery,
): Promise<ApiResult<RoutineReport[]>> {
    return toApiResult(async (): Promise<RoutineReport[]> => {
        const [routines, summaries]: [CareRoutine[], RoutineReportSummary[]] = await Promise.all([
            fetchAllPages(client, buildCarePath(petId, 'routines'), careRoutineSchema),
            fetchAllPages(client, buildCarePath(petId, 'summary'), routineReportSummarySchema, {
                from,
                to,
            }),
        ]);

        return buildCareReport(routines, summaries);
    });
}
