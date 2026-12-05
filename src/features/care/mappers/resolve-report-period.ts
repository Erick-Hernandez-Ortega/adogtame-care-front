import { shiftCivilDate } from '@/shared/date/shift-civil-date';

import { HISTORY_DAYS, REPORT_MAXIMUM_DAYS } from '../constants/care.constants';
import type { CareReportPeriod, CareReportSearch } from '../contracts/care-inputs.contract';

/** Completes a period of which the address may give only one end, or none. */
export function resolveReportPeriod(search: CareReportSearch, today: string): CareReportPeriod {
    const { from, to }: CareReportSearch = search;

    if (from === undefined) {
        const end: string = to ?? today;

        return { from: shiftCivilDate(end, 1 - HISTORY_DAYS), to: end };
    }

    if (to !== undefined) {
        return { from, to };
    }

    const furthest: string = shiftCivilDate(from, REPORT_MAXIMUM_DAYS - 1);
    const reachable: string = furthest < today ? furthest : today;

    return { from, to: reachable < from ? from : reachable };
}
