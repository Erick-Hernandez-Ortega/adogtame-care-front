import type { CareActivity } from '../contracts/care-activity.contract';
import type { CareRoutine } from '../contracts/care-routine.contract';
import type { CareCounts, CareDay } from '../contracts/care-summary.contract';

export interface RoutineProgress {
    routine: CareRoutine;
    /** Whether the routine counts by day, or by week when it has no fixed days. */
    span: 'day' | 'week';
    /** Expected and completed in the current day or week of the routine's time zone. */
    current: CareCounts;
    /** The latest days, oldest first. Empty for routines counted by week. */
    recentDays: CareDay[];
}

export interface CareHistoryEntry extends CareActivity {
    routineTitle: string;
}

/** The single form open on the care page, if any. */
export type OpenCareForm =
    | { mode: 'create' }
    | { mode: 'edit' | 'activity'; routineId: string }
    | null;
