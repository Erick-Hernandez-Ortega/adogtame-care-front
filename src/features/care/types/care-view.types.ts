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

export interface CareHistory {
    entries: CareHistoryEntry[];
    /** Every routine of the pet, to filter by. */
    routines: CareRoutine[];
    /** Older records may be missing because the period holds too many. */
    isTruncated: boolean;
}

/** The single form open on the care page, if any. */
export type OpenCareForm =
    | { mode: 'create' }
    | { mode: 'edit' | 'activity'; routineId: string }
    | null;

/** What this feature needs to know about a pet. */
export interface CarePet {
    id: string;
    name: string;
}

export interface PetRoutines {
    petId: string;
    routines: RoutineProgress[];
}

export interface PendingRoutine {
    petId: string;
    progress: RoutineProgress;
}

/** Care still to do across several pets. */
export interface TodayCare {
    hasRoutines: boolean;
    pending: PendingRoutine[];
}
