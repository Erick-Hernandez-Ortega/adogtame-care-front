import type { ApiClient } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import { shiftCivilDate } from '@/shared/date/shift-civil-date';

import {
    type CareActivity,
    type CareHistoryEntry,
    careActivitySchema,
} from '../model/care-activity';
import { type CareRoutine, careRoutineSchema } from '../model/care-routine';
import { buildCarePath } from './fetch-care-overview';

export const HISTORY_DAYS: number = 30;

/** Activities of the latest days, newest first, with the title of their routine. */
export function fetchCareHistory(
    client: ApiClient,
    petId: string,
    now: Date,
): Promise<ApiResult<CareHistoryEntry[]>> {
    return toApiResult(async (): Promise<CareHistoryEntry[]> => {
        const from: string = shiftCivilDate(now.toISOString().slice(0, 10), -HISTORY_DAYS);
        const [activities, routines]: [CareActivity[], CareRoutine[]] = await Promise.all([
            fetchAllPages(client, buildCarePath(petId, 'activities'), careActivitySchema, { from }),
            fetchAllPages(client, buildCarePath(petId, 'routines'), careRoutineSchema),
        ]);

        return activities.map(
            (activity: CareActivity): CareHistoryEntry => ({
                ...activity,
                routineTitle:
                    routines.find((routine): boolean => routine.id === activity.routineId)?.title ??
                    '',
            }),
        );
    });
}
