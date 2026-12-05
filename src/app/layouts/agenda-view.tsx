import type { ReactElement } from 'react';

import { AgendaDatedItem } from '@/app/layouts/agenda-dated-item';
import { AgendaDaySection } from '@/app/layouts/agenda-day-section';
import { AgendaRoutineItem } from '@/app/layouts/agenda-routine-item';
import { AgendaSection } from '@/app/layouts/agenda-section';
import type { Agenda, DatedEntry } from '@/app/types/agenda.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

function renderDated(entry: DatedEntry): ReactElement {
    return <AgendaDatedItem key={entry.key} entry={entry} />;
}

export function AgendaView({ agenda }: { agenda: Agenda }): ReactElement {
    return (
        <>
            {agenda.overdue.length > 0 && (
                <AgendaSection title={m.calendar_overdue()}>
                    {agenda.overdue.map(renderDated)}
                </AgendaSection>
            )}
            {agenda.weekly.length > 0 && (
                <AgendaSection title={m.calendar_weekly()}>
                    {agenda.weekly.map(
                        (entry): ReactElement => (
                            <AgendaRoutineItem
                                key={entry.key}
                                entry={entry}
                                progress={m.care_week_progress({
                                    completed: entry.completed,
                                    expected: entry.expected,
                                })}
                            />
                        ),
                    )}
                </AgendaSection>
            )}
            {agenda.days.map(
                (day, index): ReactElement => (
                    <AgendaDaySection key={day.date} day={day} isToday={index === 0} />
                ),
            )}
            {agenda.later.length > 0 && (
                <AgendaSection title={m.calendar_later()}>
                    {agenda.later.map(renderDated)}
                </AgendaSection>
            )}
        </>
    );
}
