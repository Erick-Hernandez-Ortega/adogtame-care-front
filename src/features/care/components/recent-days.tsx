import type { ReactElement } from 'react';

import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import { cn } from '@/shared/lib/utils';

import type { CareDay } from '../contracts/care-summary.contract';

function describeDay(day: CareDay): string {
    return m.care_day_progress({
        date: formatCivilDate(day.localDay, getLocale()),
        completed: day.completed,
        expected: day.expected,
    });
}

function getTone(day: CareDay): string {
    if (day.expected === 0) {
        return 'bg-muted text-muted-foreground';
    }

    return day.completed >= day.expected ? 'bg-success-soft' : 'bg-highlight-soft';
}

interface RecentDaysProps {
    days: CareDay[];
    /** Name of the list, when the days are not the latest ones. */
    label?: string;
}

/** Days of a routine: completed over expected. */
export function RecentDays({ days, label }: RecentDaysProps): ReactElement {
    return (
        <ul aria-label={label ?? m.care_recent_days()} className="flex flex-wrap gap-1.5">
            {days.map(
                (day: CareDay): ReactElement => (
                    <li
                        key={day.localDay}
                        title={describeDay(day)}
                        className={cn(
                            'flex min-w-11 flex-col items-center rounded-lg px-2 py-1 text-xs',
                            getTone(day),
                        )}
                    >
                        <span className="sr-only">{describeDay(day)}</span>
                        <span aria-hidden="true">{day.localDay.slice(8)}</span>
                        <span aria-hidden="true" className="font-semibold">
                            {day.completed}/{day.expected}
                        </span>
                    </li>
                ),
            )}
        </ul>
    );
}
