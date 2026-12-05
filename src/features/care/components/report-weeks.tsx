import type { ReactElement } from 'react';

import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { ReportedWeek } from '../contracts/care-report.contract';

export function ReportWeeks({ weeks }: { weeks: ReportedWeek[] }): ReactElement {
    return (
        <ul className="flex flex-col gap-1 text-sm">
            {weeks.map(
                (week: ReportedWeek): ReactElement => (
                    <li key={week.weekStart}>
                        {m.care_report_week({
                            date: formatCivilDate(week.weekStart, getLocale()),
                            completed: week.completed,
                            expected: week.expected,
                        })}
                    </li>
                ),
            )}
        </ul>
    );
}
