import type { ActivityDraft } from './care-activity.contract';
import type { RoutineDraft } from './care-routine.contract';

export interface CareTarget {
    petId: string;
}

/** Narrows the history. Without `from`, it covers the days up to `to`, or to today. */
export interface CareHistoryFilters {
    routineId?: string | undefined;
    /** First local day, as `YYYY-MM-DD`. */
    from?: string | undefined;
    /** Last local day, as `YYYY-MM-DD`. */
    to?: string | undefined;
}

export interface CareHistoryQuery extends CareTarget, CareHistoryFilters {}

/** Local days, both included. */
export interface CareReportPeriod {
    from: string;
    to: string;
}

/** The period of the progress address, of which either end may be left out. */
export type CareReportSearch = Partial<Record<keyof CareReportPeriod, string | undefined>>;

export interface CareReportQuery extends CareTarget, CareReportPeriod {}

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
