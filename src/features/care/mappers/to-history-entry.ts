import type { CareActivity } from '../contracts/care-activity.contract';
import type { CareRoutine } from '../contracts/care-routine.contract';
import type { CareHistoryEntry } from '../types/care-view.types';

/** Adds to an activity the title of its routine. */
export function toHistoryEntry(activity: CareActivity, routines: CareRoutine[]): CareHistoryEntry {
    const routine: CareRoutine | undefined = routines.find(
        (candidate: CareRoutine): boolean => candidate.id === activity.routineId,
    );

    return { ...activity, routineTitle: routine?.title ?? '' };
}
