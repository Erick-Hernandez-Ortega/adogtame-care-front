import { shiftCivilDate } from '@/shared/date/shift-civil-date';

import { REPORT_MAXIMUM_DAYS } from '../constants/care.constants';

/** Whether the backend accepts a summary between two dates, both included. */
export function isReportPeriod(from: string, to: string): boolean {
    // Civil dates in `YYYY-MM-DD` compare correctly as text.
    return from <= to && to <= shiftCivilDate(from, REPORT_MAXIMUM_DAYS - 1);
}
