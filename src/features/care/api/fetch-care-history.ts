import { toApiResult } from '@/shared/api/api-result';
import { MAXIMUM_LISTED_ITEMS } from '@/shared/api/constants/pagination.constants';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { shiftCivilDate } from '@/shared/date/shift-civil-date';

import { HISTORY_DAYS } from '../constants/care.constants';
import type { CareActivity } from '../contracts/care-activity.contract';
import type { CareHistoryQuery } from '../contracts/care-inputs.contract';
import type { CareRoutine } from '../contracts/care-routine.contract';
import { toHistoryEntry } from '../mappers/to-history-entry';
import { careActivitySchema } from '../schemas/care-activity.schema';
import { careRoutineSchema } from '../schemas/care-routine.schema';
import type { CareHistory, CareHistoryEntry } from '../types/care-view.types';
import { buildCarePath } from './build-care-path';

function buildFilters(query: CareHistoryQuery, now: Date): Record<string, string> {
    const { routineId, from, to }: CareHistoryQuery = query;
    const end: string = to ?? now.toISOString().slice(0, 10);

    return {
        from: from ?? shiftCivilDate(end, -HISTORY_DAYS),
        ...(to === undefined ? {} : { to }),
        ...(routineId === undefined ? {} : { routineId }),
    };
}

/** Activities of a period, newest first, with the title of their routine. */
export function fetchCareHistory(
    client: ApiClient,
    query: CareHistoryQuery,
    now: Date,
): Promise<ApiResult<CareHistory>> {
    return toApiResult(async (): Promise<CareHistory> => {
        const activitiesPath: string = buildCarePath(query.petId, 'activities');
        const [activities, routines]: [CareActivity[], CareRoutine[]] = await Promise.all([
            fetchAllPages(client, activitiesPath, careActivitySchema, buildFilters(query, now)),
            fetchAllPages(client, buildCarePath(query.petId, 'routines'), careRoutineSchema),
        ]);

        return {
            entries: activities.map(
                (activity: CareActivity): CareHistoryEntry => toHistoryEntry(activity, routines),
            ),
            routines,
            isTruncated: activities.length >= MAXIMUM_LISTED_ITEMS,
        };
    });
}
