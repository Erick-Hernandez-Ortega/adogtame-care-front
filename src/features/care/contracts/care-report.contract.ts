import type { CareCounts, CareDay, CareWeek } from './care-summary.contract';

export interface ReportCounts extends CareCounts {
    /** What was expected and not recorded. */
    missed: number;
}

export interface ReportedDay extends CareDay, ReportCounts {}

export interface ReportedWeek extends CareWeek, ReportCounts {}

/** A routine over a period, as returned by `GET /pets/:petId/care/summary`. */
export interface RoutineReportSummary {
    routineId: string;
    days: ReportedDay[];
    weeks: ReportedWeek[];
}
