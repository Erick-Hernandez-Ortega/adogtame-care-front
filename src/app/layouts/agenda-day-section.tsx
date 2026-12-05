import type { ReactElement } from 'react';

import { AgendaDatedItem } from '@/app/layouts/agenda-dated-item';
import { AgendaRoutineItem } from '@/app/layouts/agenda-routine-item';
import { AgendaSection } from '@/app/layouts/agenda-section';
import type { AgendaDay } from '@/app/types/agenda.types';
import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

interface AgendaDaySectionProps {
    day: AgendaDay;
    isToday: boolean;
}

export function AgendaDaySection({ day, isToday }: AgendaDaySectionProps): ReactElement {
    const date: string = formatCivilDate(day.date, getLocale());

    return (
        <AgendaSection title={isToday ? m.calendar_today({ date }) : date}>
            {day.dated.map(
                (entry): ReactElement => (
                    <AgendaDatedItem key={entry.key} entry={entry} />
                ),
            )}
            {day.routines.map(
                (entry): ReactElement => (
                    <AgendaRoutineItem
                        key={entry.key}
                        entry={entry}
                        progress={
                            isToday
                                ? m.care_today_progress({
                                      completed: entry.completed,
                                      expected: entry.expected,
                                  })
                                : m.calendar_expected({ expected: entry.expected })
                        }
                    />
                ),
            )}
            {day.dated.length === 0 && day.routines.length === 0 && (
                <li className="text-muted-foreground text-sm">{m.calendar_nothing()}</li>
            )}
        </AgendaSection>
    );
}
