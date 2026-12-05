import type { ComponentProps, ReactElement } from 'react';
import { enUS, es } from 'react-day-picker/locale';

import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import { cn } from '@/shared/lib/utils';
import { Calendar as ShadcnCalendar } from '@/shared/ui/calendar';

type ShadcnCalendarProps = ComponentProps<typeof ShadcnCalendar>;

/** Props of `Calendar`. Every prop of the shadcn primitive is accepted. */
export type CalendarProps = ShadcnCalendarProps;

/**
 * Month grid to pick days, in the language of the page. Dates are local to the browser.
 *
 * @example
 * <Calendar mode="single" selected={date} onSelect={setDate} captionLayout="dropdown" />
 */
export function Calendar({ className, ...props }: CalendarProps): ReactElement {
    return (
        <ShadcnCalendar
            locale={getLocale() === 'es' ? es : enUS}
            className={cn(
                'text-sm [--cell-radius:var(--radius-lg)] [--cell-size:--spacing(9)]',
                className,
            )}
            {...(props as ShadcnCalendarProps)}
        />
    );
}
