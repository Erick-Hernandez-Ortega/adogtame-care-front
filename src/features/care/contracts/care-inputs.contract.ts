import type { ActivityDraft } from './care-activity.contract';
import type { RoutineDraft } from './care-routine.contract';

export interface CareTarget {
    petId: string;
}

export interface RoutineSave {
    petId: string;
    /** Absent for a new routine. */
    routineId?: string | undefined;
    routine: RoutineDraft;
    /** Time zone of the creator. A correction keeps the stored one. */
    timezone: string;
}

export interface ActivityLog extends ActivityDraft {
    petId: string;
    routineId: string;
}

export interface TodayCareQuery {
    petIds: string[];
}
