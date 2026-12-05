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
    /** Present when a list mixes the records of several pets. */
    petName?: string | undefined;
}

export interface SharedHistory {
    entries: CareHistoryEntry[];
    /** Older records may be missing because the period holds too many. */
    isTruncated: boolean;
}

export interface CareHistory extends SharedHistory {
    /** Every routine of the pet, to filter by. */
    routines: CareRoutine[];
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

/** A routine in a list that mixes pets. */
export interface PetRoutine {
    petId: string;
    progress: RoutineProgress;
}

/** Care still to do across several pets. */
export interface TodayCare {
    hasRoutines: boolean;
    pending: PetRoutine[];
}
