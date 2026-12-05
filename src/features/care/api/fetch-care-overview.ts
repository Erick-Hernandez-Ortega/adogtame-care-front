import { toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { shiftCivilDate } from '@/shared/date/shift-civil-date';

import type { CareRoutine } from '../contracts/care-routine.contract';
import type { RoutineSummary } from '../contracts/care-summary.contract';
import { buildRoutineProgress } from '../mappers/build-routine-progress';
import { careRoutineSchema } from '../schemas/care-routine.schema';
import { routineSummarySchema } from '../schemas/care-summary.schema';
import type { RoutineProgress } from '../types/care-view.types';
import { buildCarePath } from './build-care-path';

/** Every routine of a pet with its progress. */
export function fetchCareOverview(
    client: ApiClient,
    petId: string,
    now: Date,
): Promise<ApiResult<RoutineProgress[]>> {
    return toApiResult(async (): Promise<RoutineProgress[]> => {
        const routines: CareRoutine[] = await fetchAllPages(
            client,
            buildCarePath(petId, 'routines'),
            careRoutineSchema,
        );

        if (routines.length === 0) {
            return [];
        }

        const today: string = now.toISOString().slice(0, 10);
        // A week back and a day ahead covers "today" in every time zone.
        const summaries: RoutineSummary[] = await fetchAllPages(
            client,
            buildCarePath(petId, 'summary'),
            routineSummarySchema,
            { from: shiftCivilDate(today, -7), to: shiftCivilDate(today, 1) },
        );

        return routines.map(
            (routine: CareRoutine): RoutineProgress =>
                buildRoutineProgress(
                    routine,
                    summaries.find((summary): boolean => summary.routineId === routine.id),
                    now,
                ),
        );
    });
}
