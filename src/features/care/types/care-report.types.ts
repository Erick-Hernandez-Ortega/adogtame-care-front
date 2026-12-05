import type { FormEvent } from 'react';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { CareReportPeriod } from '../contracts/care-inputs.contract';
import type { ReportCounts, ReportedDay, ReportedWeek } from '../contracts/care-report.contract';
import type { CareRoutine } from '../contracts/care-routine.contract';

export interface RoutineReport {
    routine: CareRoutine;
    totals: ReportCounts;
    /** Empty for routines counted by week. */
    days: ReportedDay[];
    /** Only for routines counted by week. */
    weeks: ReportedWeek[];
}

export interface CareReportData {
    period: CareReportPeriod;
    /** UTC date, fixed when loading so server and browser agree. */
    today: string;
    routines: ApiResult<RoutineReport[]>;
}

export interface ReportPeriodState {
    rangeError: string | undefined;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}
