import type {
    ReportCounts,
    ReportedDay,
    ReportedWeek,
    RoutineReportSummary,
} from '../contracts/care-report.contract';
import type { CareRoutine } from '../contracts/care-routine.contract';
import type { RoutineReport } from '../types/care-report.types';

function addUp(entries: ReportCounts[]): ReportCounts {
    return entries.reduce(
        (total: ReportCounts, entry: ReportCounts): ReportCounts => ({
            expected: total.expected + entry.expected,
            completed: total.completed + entry.completed,
            // Doing more one day does not make up for another, so this is not a subtraction.
            missed: total.missed + entry.missed,
        }),
        { expected: 0, completed: 0, missed: 0 },
    );
}

/** What each routine added up to over a period. */
export function buildCareReport(
    routines: CareRoutine[],
    summaries: RoutineReportSummary[],
): RoutineReport[] {
    return routines.map((routine: CareRoutine): RoutineReport => {
        const summary: RoutineReportSummary | undefined = summaries.find(
            (candidate: RoutineReportSummary): boolean => candidate.routineId === routine.id,
        );
        const days: ReportedDay[] = summary?.days ?? [];
        const weeks: ReportedWeek[] = summary?.weeks ?? [];

        return { routine, days, weeks, totals: addUp([...days, ...weeks]) };
    });
}
