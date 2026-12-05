import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import type { DatedEntry } from '@/app/types/agenda.types';
import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

export function AgendaDatedItem({ entry }: { entry: DatedEntry }): ReactElement {
    const date: string = formatCivilDate(entry.date, getLocale());
    const isVaccine: boolean = entry.type === 'vaccine';

    return (
        <li className="flex flex-col items-start py-3 first:pt-0 last:pb-0">
            <span className="text-sm font-semibold break-words">{entry.title}</span>
            <Link
                to="/pets/$petId/health/$kind"
                params={{ petId: entry.petId, kind: isVaccine ? 'vaccinations' : 'medications' }}
                className="text-primary text-sm font-medium"
            >
                {entry.petName}
            </Link>
            <span className="text-muted-foreground text-xs">
                {isVaccine ? m.calendar_vaccine({ date }) : m.calendar_medication({ date })}
            </span>
        </li>
    );
}
