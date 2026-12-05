import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { UpcomingVaccine } from '../types/upcoming-vaccine.types';

export function describeDueDate(
    { timing, dueDate }: Pick<UpcomingVaccine, 'timing' | 'dueDate'>,
    locale: string,
): string {
    if (timing === 'today') {
        return m.vaccine_due_today();
    }

    const date: string = formatCivilDate(dueDate, locale);

    return timing === 'overdue' ? m.vaccine_overdue({ date }) : m.vaccine_due_on({ date });
}
