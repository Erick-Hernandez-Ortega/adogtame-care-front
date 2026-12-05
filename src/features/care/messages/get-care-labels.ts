import type { Choice } from '@/shared/adogtame-care-ui/choice-group/choice.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RoutineFrequency } from '../contracts/care-routine.contract';
import type { Weekday } from '../types/care.types';

export function getTypeOptions(): Choice[] {
    return [
        { value: 'FEEDING', label: m.care_type_feeding() },
        { value: 'WALK', label: m.care_type_walk() },
        { value: 'HYGIENE', label: m.care_type_hygiene() },
        { value: 'OTHER', label: m.care_type_other() },
    ];
}

export function getWeekdayOptions(): Choice[] {
    return [
        { value: 'MONDAY', label: m.weekday_monday() },
        { value: 'TUESDAY', label: m.weekday_tuesday() },
        { value: 'WEDNESDAY', label: m.weekday_wednesday() },
        { value: 'THURSDAY', label: m.weekday_thursday() },
        { value: 'FRIDAY', label: m.weekday_friday() },
        { value: 'SATURDAY', label: m.weekday_saturday() },
        { value: 'SUNDAY', label: m.weekday_sunday() },
    ];
}

/** For example "2 per day · Monday, Friday · 08:00". */
export function describeFrequency(frequency: RoutineFrequency): string {
    const count: number = frequency.timesPerPeriod;
    const days: string = getWeekdayOptions()
        .filter((option): boolean => frequency.weekdays.includes(option.value as Weekday))
        .map((option): string => option.label)
        .join(', ');
    const base: string =
        frequency.period === 'DAILY' ? m.care_per_day({ count }) : m.care_per_week({ count });

    return [base, days, frequency.suggestedTimes.join(', ')]
        .filter((part: string): boolean => part !== '')
        .join(' · ');
}
