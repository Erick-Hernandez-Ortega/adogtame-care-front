import type { ApiClient } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import { shiftCivilDate } from '@/shared/date/shift-civil-date';

import { type CareRoutine, careRoutineSchema } from '../model/care-routine';
import { type RoutineSummary, routineSummarySchema } from '../model/care-summary';
import { buildRoutineProgress, type RoutineProgress } from '../model/routine-progress';

export function buildCarePath(petId: string, resource: string): string {
    return `/pets/${encodeURIComponent(petId)}/care/${resource}`;
}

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
