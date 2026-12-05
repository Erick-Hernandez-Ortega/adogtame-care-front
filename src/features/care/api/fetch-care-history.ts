import { toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { shiftCivilDate } from '@/shared/date/shift-civil-date';

import { HISTORY_DAYS } from '../constants/care.constants';
import type { CareActivity } from '../contracts/care-activity.contract';
import type { CareRoutine } from '../contracts/care-routine.contract';
import { toHistoryEntry } from '../mappers/to-history-entry';
import { careActivitySchema } from '../schemas/care-activity.schema';
import { careRoutineSchema } from '../schemas/care-routine.schema';
import type { CareHistoryEntry } from '../types/care-view.types';
import { buildCarePath } from './build-care-path';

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
            (activity: CareActivity): CareHistoryEntry => toHistoryEntry(activity, routines),
        );
    });
}
