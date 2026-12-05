import type { ReactElement } from 'react';

import { Calendar } from '@/shared/adogtame-care-ui/calendar/calendar';
import { parseCivilDate, toCivilDate } from '@/shared/date/civil-date';

const OLDEST_YEAR: number = 1980;

const YEARS_AHEAD: number = 20;

interface DatePickerCalendarProps {
    value: string;
    maximumDate: string | undefined;
    onSelect: (value: string) => void;
}

/** Calendar of a `DateField`, with month and year selectors to travel far quickly. */
export function DatePickerCalendar(props: DatePickerCalendarProps): ReactElement {
    const selected: Date | undefined = parseCivilDate(props.value);
    const maximum: Date | undefined = parseCivilDate(props.maximumDate ?? '');
    const lastMonth: Date = maximum ?? new Date(new Date().getFullYear() + YEARS_AHEAD, 11);

    return (
        <Calendar
            mode="single"
            captionLayout="dropdown"
            autoFocus={true}
            selected={selected}
            defaultMonth={selected ?? new Date()}
            startMonth={new Date(OLDEST_YEAR, 0)}
            endMonth={lastMonth}
            disabled={maximum === undefined ? [] : { after: maximum }}
            onSelect={(date: Date | undefined): void => {
                // Choosing the selected day again keeps it.
                props.onSelect(date === undefined ? props.value : toCivilDate(date));
            }}
        />
    );
}
