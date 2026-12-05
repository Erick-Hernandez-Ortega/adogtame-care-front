import { m } from '@/shared/i18n/paraglide/messages.js';

import { isReportPeriod } from '../utils/is-report-period';
import { validateHistoryRange } from './validate-history-range';

/** Translated problem of a period to report. Either end may be left empty. */
export function validateReportRange(from: string, to: string): string | undefined {
    const reversed: string | undefined = validateHistoryRange(from, to);

    if (reversed !== undefined || from === '' || to === '') {
        return reversed;
    }

    return isReportPeriod(from, to) ? undefined : m.care_report_range_error();
}
